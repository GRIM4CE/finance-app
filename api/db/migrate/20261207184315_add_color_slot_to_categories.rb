class AddColorSlotToCategories < ActiveRecord::Migration[8.1]
  def change
    add_column :categories, :color_slot, :string
  end
end
