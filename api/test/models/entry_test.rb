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

  test "between returns the entries dated from the first day to the last" do
    account = accounts(:one)
    first_day = account.entries.create!(amount_cents: -100, occurred_on: "2026-07-01")
    last_day = account.entries.create!(amount_cents: -100, occurred_on: "2026-09-30")
    account.entries.create!(amount_cents: -100, occurred_on: "2026-06-30")
    account.entries.create!(amount_cents: -100, occurred_on: "2026-10-01")

    assert_equal [ first_day, last_day ], Entry.between("2026-07-01", "2026-09-30").order(:occurred_on).to_a
  end

  test "spending counts spending categories and uncategorized money out" do
    account = accounts(:one)
    purchase = account.entries.create!(amount_cents: -500, occurred_on: "2026-07-01", category: categories(:one))
    refund = account.entries.create!(amount_cents: 200, occurred_on: "2026-07-02", category: categories(:one))
    unknown_out = account.entries.create!(amount_cents: -300, occurred_on: "2026-07-03")
    account.entries.create!(amount_cents: 300, occurred_on: "2026-07-04")
    account.entries.create!(amount_cents: 900, occurred_on: "2026-07-05", category: categories(:two))

    assert_equal [ purchase, refund, unknown_out ], Entry.between("2026-07-01", "2026-07-31").spending.order(:occurred_on).to_a
  end

  test "income counts income categories and uncategorized money in" do
    account = accounts(:one)
    salary = account.entries.create!(amount_cents: 900, occurred_on: "2026-07-01", category: categories(:two))
    unknown_in = account.entries.create!(amount_cents: 300, occurred_on: "2026-07-02")
    account.entries.create!(amount_cents: -300, occurred_on: "2026-07-03")
    account.entries.create!(amount_cents: -500, occurred_on: "2026-07-04", category: categories(:one))

    assert_equal [ salary, unknown_in ], Entry.between("2026-07-01", "2026-07-31").income.order(:occurred_on).to_a
  end

  test "uncategorized returns the entries with no category" do
    uncategorized = accounts(:one).entries.create!(amount_cents: -100, occurred_on: "2026-07-01")

    assert_equal [ uncategorized ], Entry.uncategorized.to_a
  end
end
