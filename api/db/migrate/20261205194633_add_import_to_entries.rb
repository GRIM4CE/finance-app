class AddImportToEntries < ActiveRecord::Migration[8.1]
  def change
    add_reference :entries, :import, null: true, foreign_key: true
  end
end
