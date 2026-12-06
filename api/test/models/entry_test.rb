require "test_helper"

class EntryTest < ActiveSupport::TestCase
  # test "the truth" do
  #   assert true
  # end

  test "in_month returns the entries dated within that month" do
    account = accounts(:one)
    first_day = account.entries.create!(amount_cents: -100, occurred_on: "2026-07-01")
    last_day = account.entries.create!(amount_cents: -100, occurred_on: "2026-07-31")
    account.entries.create!(amount_cents: -100, occurred_on: "2026-06-30")
    account.entries.create!(amount_cents: -100, occurred_on: "2026-08-01")

    assert_equal [ first_day, last_day ], Entry.in_month("2026-07").order(:occurred_on).to_a
  end

  test "uncategorized returns the entries with no category" do
    uncategorized = accounts(:one).entries.create!(amount_cents: -100, occurred_on: "2026-07-01")

    assert_equal [ uncategorized ], Entry.uncategorized.to_a
  end
end
