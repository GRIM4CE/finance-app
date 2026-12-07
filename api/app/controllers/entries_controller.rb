class EntriesController < ApplicationController
  before_action :set_entry, only: %i[ show update destroy ]

  # GET /entries
  def index
    @entries = Entry.includes(:account, :category, :payee).order(occurred_on: :desc, id: :desc)
    @entries = @entries.in_month(params[:month]) if params[:month].present?
    @entries = filter_by_account_and_category(@entries)

    render json: entry_json(@entries)
  end

  # GET /entries/months
  def months
    months = Entry.distinct.pluck(Arel.sql("to_char(occurred_on, 'YYYY-MM')"))

    render json: months.sort
  end

  # GET /entries/summary?from=2026-01-01&to=2026-12-31&kind=income
  def summary
    currency = params[:currency].presence || "USD"
    entries = Entry.between(params[:from], params[:to]).joins(:account).where(accounts: { currency: currency })
    entries = filter_by_account_and_category(entries)
    spending = entries.spending
    income = entries.income

    selected, sign = params[:kind] == "income" ? [ income, 1 ] : [ spending, -1 ]

    by_category = selected.group("categories.id", "categories.name", "categories.color_slot").sum(:amount_cents)
    by_account = selected.joins(:account).group("accounts.id", "accounts.name").sum(:amount_cents)

    render json: {
      from: params[:from],
      to: params[:to],
      spending: -spending.sum(:amount_cents),
      income: income.sum(:amount_cents),
      currency: currency,
      count: selected.count,
      by_category: by_category.map { |(id, name, color_slot), total|
        { id: id, name: name, color_slot: color_slot, total: sign * total }
      },
      by_account: by_account.map { |(id, name), total| { id: id, name: name, total: sign * total } }
    }
  end

  # GET /entries/1
  def show
    render json: entry_json(@entry)
  end

  # POST /entries
  def create
    @entry = Entry.new(entry_params)

    if @entry.save
      render json: @entry, status: :created, location: @entry
    else
      render json: @entry.errors, status: :unprocessable_content
    end
  end

  # PATCH/PUT /entries/1
  def update
    if @entry.update(entry_params)
      render json: entry_json(@entry)
    else
      render json: @entry.errors, status: :unprocessable_content
    end
  end

  # DELETE /entries/1
  def destroy
    @entry.destroy!
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_entry
      @entry = Entry.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def entry_params
      params.expect(entry: [ :account_id, :category_id, :amount_cents, :occurred_on, :description, :payee_id, :external_id ])
    end

    def entry_json(entries)
      entries.as_json(
        include: {
          account: { only: [ :id, :name, :currency ] },
          category: { only: [ :id, :name, :kind ] },
          payee: { only: [ :id, :name ] }
        }
      )
    end

    def filter_by_account_and_category(entries)
      entries = entries.where(account_id: params[:account_id]) if params[:account_id].present?
      entries = entries.where(category_id: params[:category_id]) if params[:category_id].present?
      entries = entries.uncategorized if params[:uncategorized].present?
      entries
    end
end
