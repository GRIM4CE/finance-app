class PayeeAliasesController < ApplicationController
  before_action :set_payee

  def create
    payee_alias = @payee.payee_aliases.new(pattern: params[:pattern])

    if payee_alias.save
      render json: payee_alias.as_json(only: [ :id, :pattern ]), status: :created
    else
      render json: payee_alias.errors, status: :unprocessable_content
    end
  end

  def destroy
    @payee.payee_aliases.find(params.expect(:id)).destroy!
  end

  private

    def set_payee
      @payee = Payee.find(params.expect(:payee_id))
    end
end
