class CreateBalances < ActiveRecord::Migration[8.1]
  def change
    create_table :balances do |t|
      t.references :account, null: false, foreign_key: true
      t.integer :amount_cents, null: false
      t.date :recorded_on, null: false

      t.timestamps
    end

    add_index :balances, [ :account_id, :recorded_on ], unique: true
  end
end
