require "test_helper"

class AccountsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @account = accounts(:one)
  end

  test "should get index" do
    get accounts_url, as: :json
    assert_response :success
  end

  test "index includes owners, liability and balance figures" do
    get accounts_url, as: :json

    account = response.parsed_body.find { |a| a["id"] == @account.id }

    assert_equal [ { "id" => users(:one).id, "name" => "Jon" } ], account["owners"]
    assert_equal false, account["liability"]
    assert_equal 1, account["current_balance"]
    assert_equal "2026-12-05", account["balance_recorded_on"]
    assert_includes account.keys, "balance_one_month_ago"
    assert_includes account.keys, "balance_one_year_ago"
  end

  test "should create account" do
    assert_difference("Account.count") do
      post accounts_url, params: { account: { currency: @account.currency, institution: @account.institution, kind: @account.kind, name: @account.name } }, as: :json
    end

    assert_response :created
  end

  test "should show account" do
    get account_url(@account), as: :json
    assert_response :success
  end

  test "should update account" do
    patch account_url(@account), params: { account: { currency: @account.currency, institution: @account.institution, kind: @account.kind, name: @account.name } }, as: :json
    assert_response :success
  end

  test "should destroy account" do
    assert_difference("Account.count", -1) do
      delete account_url(@account), as: :json
    end

    assert_response :no_content
  end
end
