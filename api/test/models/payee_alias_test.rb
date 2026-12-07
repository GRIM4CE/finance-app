require "test_helper"

class PayeeAliasTest < ActiveSupport::TestCase
  # test "the truth" do
  #   assert true
  # end

  test "creating an alias names every entry with that exact description" do
    account = accounts(:one)
    match = account.entries.create!(amount_cents: -500, occurred_on: "2026-07-03", description: "MEIJER #231")
    other = account.entries.create!(amount_cents: -500, occurred_on: "2026-07-04", description: "MEIJER #431")

    payees(:one).payee_aliases.create!(pattern: "MEIJER #231")

    assert_equal payees(:one), match.reload.payee
    assert_nil other.reload.payee
  end
end
