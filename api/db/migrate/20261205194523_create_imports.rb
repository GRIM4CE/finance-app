class CreateImports < ActiveRecord::Migration[8.1]
  def change
    create_table :imports do |t|
      t.references :account, null: false, foreign_key: true
      t.string :parser
      t.string :filename
      t.string :checksum

      t.timestamps
    end

    add_index :imports, [ :account_id, :checksum ], unique: true
  end
end
