class CreatePayeeAliases < ActiveRecord::Migration[8.1]
  def change
    create_table :payee_aliases do |t|
      t.references :payee, null: false, foreign_key: true
      t.string :pattern, null: false

      t.timestamps
    end

    add_index :payee_aliases, :pattern, unique: true
  end
end
