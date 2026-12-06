require "test_helper"

class AccountTest < ActiveSupport::TestCase
  setup do
    @account = Account.create!(name: "Investments", kind: "brokerage", currency: "USD")
    @account.balances.create!(amount_cents: 100_00, recorded_on: "2025-06-01")
    @account.balances.create!(amount_cents: 250_00, recorded_on: "2026-11-01")
    @account.balances.create!(amount_cents: 300_00, recorded_on: "2026-12-01")
  end

  test "credit cards and mortgages are liabilities" do
    assert Account.new(kind: "credit_card").liability?
    assert Account.new(kind: "mortgage").liability?
    assert_not Account.new(kind: "checking").liability?
  end

  test "balance_on is the latest balance recorded on or before the date" do
    assert_equal 250_00, @account.balance_on(Date.new(2026, 11, 30))
    assert_equal 300_00, @account.balance_on(Date.new(2026, 12, 1))
  end

  test "balance_on is zero before the first balance" do
    assert_equal 0, @account.balance_on(Date.new(2025, 1, 1))
  end

  test "balance_on adds entries after the balance for ledger accounts" do
    checking = Account.create!(name: "Everyday", kind: "checking", currency: "USD")
    checking.balances.create!(amount_cents: 100_00, recorded_on: "2026-11-01")
    checking.entries.create!(amount_cents: 5_00, occurred_on: "2026-10-15")
    checking.entries.create!(amount_cents: -30_00, occurred_on: "2026-11-10")
    checking.entries.create!(amount_cents: -10_00, occurred_on: "2026-12-20")

    assert_equal 70_00, checking.balance_on(Date.new(2026, 12, 1))
  end

  test "current and past balances are read relative to today" do
    travel_to Date.new(2026, 12, 6) do
      assert_equal 300_00, @account.current_balance
      assert_equal 250_00, @account.balance_one_month_ago
      assert_equal 100_00, @account.balance_one_year_ago
    end
  end

  test "balance_recorded_on is the date of the latest balance" do
    assert_equal Date.new(2026, 12, 1), @account.balance_recorded_on
    assert_nil Account.new.balance_recorded_on
  end
end
