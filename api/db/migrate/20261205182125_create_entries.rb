class CreateEntries < ActiveRecord::Migration[8.1]
  def change
    create_table :entries do |t|
      t.references :account, null: false, foreign_key: true
      t.references :category, null: true, foreign_key: true
      t.integer :amount_cents, null: false
      t.date :occurred_on, null: false
      t.string :description
      t.string :display_name
      t.string :external_id

      t.timestamps
    end

    add_index :entries, [ :account_id, :external_id ], unique: true
  end
end
