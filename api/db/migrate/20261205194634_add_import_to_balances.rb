class AddImportToBalances < ActiveRecord::Migration[8.1]
  def change
    add_reference :balances, :import, null: true, foreign_key: true
  end
end
