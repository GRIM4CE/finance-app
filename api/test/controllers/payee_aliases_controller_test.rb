require "test_helper"

class PayeeAliasesControllerTest < ActionDispatch::IntegrationTest
  test "create saves the alias and names matching entries" do
    payee = payees(:one)
    entry = accounts(:one).entries.create!(amount_cents: -500, occurred_on: "2026-07-03", description: "MEIJER #231")

    assert_difference("PayeeAlias.count") do
      post payee_aliases_url(payee), params: { pattern: "MEIJER #231" }, as: :json
    end

    assert_response :created
    assert_equal "MEIJER #231", response.parsed_body["pattern"]
    assert_equal payee, entry.reload.payee
  end

  test "create rejects a pattern another payee already has" do
    entry = accounts(:one).entries.create!(amount_cents: -500, occurred_on: "2026-07-03", description: "GROCER")

    assert_no_difference("PayeeAlias.count") do
      post payee_aliases_url(payees(:two)), params: { pattern: "GROCER" }, as: :json
    end

    assert_response :unprocessable_content
    assert_nil entry.reload.payee
  end

  test "destroy removes the alias and leaves its entries named" do
    payee = payees(:one)
    entry = accounts(:one).entries.create!(amount_cents: -500, occurred_on: "2026-07-03", description: "GROCER", payee: payee)

    assert_difference("PayeeAlias.count", -1) do
      delete payee_alias_url(payee, payee_aliases(:one)), as: :json
    end

    assert_response :no_content
    assert_equal payee, entry.reload.payee
  end

  test "destroy does not remove another payee's alias" do
    assert_no_difference("PayeeAlias.count") do
      delete payee_alias_url(payees(:two), payee_aliases(:one)), as: :json
    end

    assert_response :not_found
  end
end
