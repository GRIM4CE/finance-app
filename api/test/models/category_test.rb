require "test_helper"

class CategoryTest < ActiveSupport::TestCase
  # test "the truth" do
  #   assert true
  # end

  test "color_slot takes a theme slot key or nothing" do
    category = categories(:one)

    category.color_slot = "series-3"
    assert category.valid?

    category.color_slot = nil
    assert category.valid?

    category.color_slot = "#ff0000"
    assert_not category.valid?

    category.color_slot = "series-22"
    assert_not category.valid?
  end
end
