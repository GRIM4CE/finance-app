require "test_helper"

class PayeesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @payee = payees(:one)
  end

  test "should get index" do
    get payees_url, as: :json
    assert_response :success
  end

  test "should create payee" do
    assert_difference("Payee.count") do
      post payees_url, params: { payee: { name: @payee.name } }, as: :json
    end

    assert_response :created
  end

  test "should show payee" do
    get payee_url(@payee), as: :json
    assert_response :success
  end

  test "should update payee" do
    patch payee_url(@payee), params: { payee: { name: @payee.name } }, as: :json
    assert_response :success
  end

  test "should destroy payee" do
    assert_difference("Payee.count", -1) do
      delete payee_url(@payee), as: :json
    end

    assert_response :no_content
  end
end
