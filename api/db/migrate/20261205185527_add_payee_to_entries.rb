class AddPayeeToEntries < ActiveRecord::Migration[8.1]
  def change
    add_reference :entries, :payee, null: true, foreign_key: true
  end
end
