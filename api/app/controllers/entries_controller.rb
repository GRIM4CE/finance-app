class EntriesController < ApplicationController
  before_action :set_entry, only: %i[ show update destroy ]

  # GET /entries
  def index
    @entries = Entry.includes(:account, :category, :payee).order(occurred_on: :desc, id: :desc)
    @entries = @entries.in_month(params[:month]) if params[:month].present?
    @entries = @entries.where(account_id: params[:account_id]) if params[:account_id].present?
    @entries = @entries.where(category_id: params[:category_id]) if params[:category_id].present?
    @entries = @entries.uncategorized if params[:uncategorized].present?

    render json: @entries.as_json(
      include: {
        account: { only: [ :id, :name, :currency ] },
        category: { only: [ :id, :name, :kind ] },
        payee: { only: [ :id, :name ] }
      }
    )
  end

  # GET /entries/months
  def months
    months = Entry.distinct.pluck(Arel.sql("to_char(occurred_on, 'YYYY-MM')"))

    render json: months.sort
  end

  # GET /entries/1
  def show
    render json: @entry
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
      render json: @entry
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
end
