require "test_helper"

class PayeesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @payee = payees(:one)
  end

  test "should get index" do
    get payees_url, as: :json
    assert_response :success
  end

  test "index filters by name" do
    get payees_url(q: "groc"), as: :json

    assert_equal [ "Grocer" ], response.parsed_body.map { |payee| payee["name"] }
  end

  test "index includes how many entries each payee has" do
    account = accounts(:one)
    account.entries.create!(amount_cents: -500, occurred_on: "2026-07-03", payee: @payee)
    account.entries.create!(amount_cents: -700, occurred_on: "2026-07-04", payee: @payee)

    get payees_url, as: :json

    counts = response.parsed_body.to_h { |payee| [ payee["name"], payee["entries_count"] ] }
    assert_equal({ "Grocer" => 2, "Employer" => 0 }, counts)
  end

  test "should create payee" do
    assert_difference("Payee.count") do
      post payees_url, params: { payee: { name: "New payee" } }, as: :json
    end

    assert_response :created
  end

  test "should show payee" do
    get payee_url(@payee), as: :json
    assert_response :success
  end

  test "show includes the payee's aliases" do
    get payee_url(@payee), as: :json

    assert_equal [ { "id" => payee_aliases(:one).id, "pattern" => "GROCER" } ], response.parsed_body["aliases"]
  end

  test "show lists the bank descriptions of the payee's entries with counts" do
    account = accounts(:one)
    account.entries.create!(amount_cents: -500, occurred_on: "2026-07-03", description: "MEIJER #231", payee: @payee)
    account.entries.create!(amount_cents: -700, occurred_on: "2026-07-04", description: "MEIJER #231", payee: @payee)
    account.entries.create!(amount_cents: -900, occurred_on: "2026-07-05", description: "MEIJER GAS", payee: @payee)
    account.entries.create!(amount_cents: -900, occurred_on: "2026-07-06", description: "MEIJER #231", payee: payees(:two))

    get payee_url(@payee), as: :json

    assert_equal(
      [
        { "description" => "MEIJER #231", "count" => 2 },
        { "description" => "MEIJER GAS", "count" => 1 }
      ],
      response.parsed_body["descriptions"]
    )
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
