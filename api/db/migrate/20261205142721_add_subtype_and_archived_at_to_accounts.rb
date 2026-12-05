class AddSubtypeAndArchivedAtToAccounts < ActiveRecord::Migration[8.1]
  def change
    add_column :accounts, :subtype, :string
    add_column :accounts, :archived_at, :datetime
  end
end
