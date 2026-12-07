require "test_helper"

class CategoriesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @category = categories(:one)
  end

  test "should get index" do
    get categories_url, as: :json
    assert_response :success
  end

  test "should create category" do
    assert_difference("Category.count") do
      post categories_url, params: { category: { kind: @category.kind, name: "New category" } }, as: :json
    end

    assert_response :created
  end

  test "should show category" do
    get category_url(@category), as: :json
    assert_response :success
  end

  test "should update category" do
    patch category_url(@category), params: { category: { kind: @category.kind, name: @category.name } }, as: :json
    assert_response :success
  end

  test "update saves a colour slot and index returns it" do
    patch category_url(@category), params: { category: { color_slot: "series-3" } }, as: :json

    assert_response :success
    assert_equal "series-3", response.parsed_body["color_slot"]

    get categories_url, as: :json

    slots = response.parsed_body.to_h { |category| [ category["name"], category["color_slot"] ] }
    assert_equal({ "Groceries" => "series-3", "Salary" => nil }, slots)
  end

  test "update rejects a colour slot the theme does not have" do
    patch category_url(@category), params: { category: { color_slot: "#ff0000" } }, as: :json

    assert_response :unprocessable_content
    assert_nil @category.reload.color_slot
  end

  test "should destroy category" do
    assert_difference("Category.count", -1) do
      delete category_url(@category), as: :json
    end

    assert_response :no_content
  end
end
