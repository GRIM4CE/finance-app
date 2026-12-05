class RemoveDisplayNameFromEntries < ActiveRecord::Migration[8.1]
  def change
    remove_column :entries, :display_name, :string
  end
end
