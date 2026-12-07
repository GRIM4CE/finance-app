class PayeesController < ApplicationController
  before_action :set_payee, only: %i[ show update destroy ]

  # GET /payees
  def index
    @payees = Payee.with_entries_count
    @payees = @payees.named_like(params[:q]) if params[:q].present?

    render json: @payees
  end

  # GET /payees/1
  def show
    render json: @payee.as_json.merge(
      aliases: @payee.payee_aliases.order(:pattern).as_json(only: [ :id, :pattern ]),
      descriptions: @payee.description_counts.map { |description, count| { description: description, count: count } }
    )
  end

  # POST /payees
  def create
    @payee = Payee.new(payee_params)

    if @payee.save
      render json: @payee, status: :created, location: @payee
    else
      render json: @payee.errors, status: :unprocessable_content
    end
  end

  # PATCH/PUT /payees/1
  def update
    if @payee.update(payee_params)
      render json: @payee
    else
      render json: @payee.errors, status: :unprocessable_content
    end
  end

  # DELETE /payees/1
  def destroy
    @payee.destroy!
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_payee
      @payee = Payee.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def payee_params
      params.expect(payee: [ :name ])
    end
end
