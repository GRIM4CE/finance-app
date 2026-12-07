require "test_helper"

class EntriesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @entry = entries(:one)
  end

  test "should get index" do
    get entries_url, as: :json
    assert_response :success
  end

  test "index filters by month, newest first" do
    account = accounts(:one)
    older = account.entries.create!(amount_cents: -500, occurred_on: "2026-07-03")
    newer = account.entries.create!(amount_cents: -700, occurred_on: "2026-07-20")
    account.entries.create!(amount_cents: -900, occurred_on: "2026-08-01")

    get entries_url(month: "2026-07"), as: :json

    assert_response :success
    assert_equal [ newer.id, older.id ], entry_ids
  end

  test "index filters by account" do
    get entries_url(account_id: accounts(:one).id), as: :json

    assert_equal [ entries(:one).id ], entry_ids
  end

  test "index filters by category" do
    get entries_url(category_id: categories(:two).id), as: :json

    assert_equal [ entries(:two).id ], entry_ids
  end

  test "index filters to uncategorized entries" do
    uncategorized = accounts(:one).entries.create!(amount_cents: -500, occurred_on: "2026-07-03")

    get entries_url(uncategorized: true), as: :json

    assert_equal [ uncategorized.id ], entry_ids
  end

  test "index includes the account, category and payee" do
    account = accounts(:one)
    account.entries.create!(amount_cents: -500, occurred_on: "2026-07-03", category: categories(:one), payee: payees(:one))
    account.entries.create!(amount_cents: -700, occurred_on: "2026-07-04")

    get entries_url(month: "2026-07"), as: :json

    bare, full = response.parsed_body
    assert_equal({ "id" => account.id, "name" => "Checking", "currency" => "USD" }, full["account"])
    assert_equal({ "id" => categories(:one).id, "name" => "Groceries", "kind" => "spending" }, full["category"])
    assert_equal({ "id" => payees(:one).id, "name" => "Grocer" }, full["payee"])
    assert_not_includes bare.keys, "category"
    assert_not_includes bare.keys, "payee"
  end

  test "months lists each month that has entries, oldest first" do
    account = accounts(:one)
    account.entries.create!(amount_cents: -500, occurred_on: "2026-07-03")
    account.entries.create!(amount_cents: -700, occurred_on: "2026-07-20")
    account.entries.create!(amount_cents: -900, occurred_on: "2025-01-15")

    get months_entries_url, as: :json

    assert_response :success
    assert_equal [ "2025-01", "2026-07", "2026-12" ], response.parsed_body
  end

  test "summary totals spending and income for a date range" do
    account = accounts(:one)
    groceries = categories(:one)
    groceries.update!(color_slot: "series-3")
    transfer = Category.create!(name: "Transfer", kind: "transfer")
    account.entries.create!(amount_cents: -5_000, occurred_on: "2026-07-03", category: groceries)
    account.entries.create!(amount_cents: 1_000, occurred_on: "2026-07-05", category: groceries)
    account.entries.create!(amount_cents: -2_000, occurred_on: "2026-07-10")
    account.entries.create!(amount_cents: 90_000, occurred_on: "2026-07-15", category: categories(:two))
    account.entries.create!(amount_cents: 300, occurred_on: "2026-07-16")
    account.entries.create!(amount_cents: -40_000, occurred_on: "2026-07-20", category: transfer)
    account.entries.create!(amount_cents: -7_000, occurred_on: "2026-08-01", category: groceries)

    get summary_entries_url(from: "2026-07-01", to: "2026-07-31"), as: :json

    assert_response :success
    summary = response.parsed_body
    assert_equal "USD", summary["currency"]
    assert_equal 6_000, summary["spending"]
    assert_equal 90_300, summary["income"]
    assert_equal 3, summary["count"]
    assert_equal(
      [
        { "id" => groceries.id, "name" => "Groceries", "color_slot" => "series-3", "total" => 4_000 },
        { "id" => nil, "name" => nil, "color_slot" => nil, "total" => 2_000 }
      ],
      summary["by_category"].sort_by { |category| -category["total"] }
    )
    assert_equal [ { "id" => account.id, "name" => "Checking", "total" => 6_000 } ], summary["by_account"]

    get summary_entries_url(from: "2026-07-01", to: "2026-07-31", kind: "income"), as: :json

    income = response.parsed_body
    assert_equal 6_000, income["spending"]
    assert_equal 90_300, income["income"]
    assert_equal 2, income["count"]
    assert_equal(
      [
        { "id" => categories(:two).id, "name" => "Salary", "color_slot" => nil, "total" => 90_000 },
        { "id" => nil, "name" => nil, "color_slot" => nil, "total" => 300 }
      ],
      income["by_category"].sort_by { |category| -category["total"] }
    )
    assert_equal [ { "id" => account.id, "name" => "Checking", "total" => 90_300 } ], income["by_account"]
  end

  test "summary narrows by account and by category" do
    checking = accounts(:one)
    brokerage = accounts(:two)
    groceries = categories(:one)
    checking.entries.create!(amount_cents: -5_000, occurred_on: "2026-07-03", category: groceries)
    checking.entries.create!(amount_cents: -2_000, occurred_on: "2026-07-10")
    brokerage.entries.create!(amount_cents: -700, occurred_on: "2026-07-12", category: groceries)
    range = { from: "2026-07-01", to: "2026-07-31" }

    get summary_entries_url(**range, account_id: checking.id), as: :json
    assert_equal 7_000, response.parsed_body["spending"]

    get summary_entries_url(**range, category_id: groceries.id), as: :json
    assert_equal 5_700, response.parsed_body["spending"]

    get summary_entries_url(**range, uncategorized: true), as: :json
    assert_equal 2_000, response.parsed_body["spending"]
  end

  test "summary leaves out accounts in another currency" do
    euros = Account.create!(name: "Compte courant", kind: "checking", currency: "EUR")
    euros.entries.create!(amount_cents: -5_000, occurred_on: "2026-07-03", category: categories(:one))

    get summary_entries_url(from: "2026-07-01", to: "2026-07-31"), as: :json
    assert_equal 0, response.parsed_body["spending"]

    get summary_entries_url(from: "2026-07-01", to: "2026-07-31", currency: "EUR"), as: :json
    assert_equal "EUR", response.parsed_body["currency"]
    assert_equal 5_000, response.parsed_body["spending"]
  end

  test "should create entry" do
    assert_difference("Entry.count") do
      post entries_url, params: { entry: { account_id: @entry.account_id, amount_cents: @entry.amount_cents, category_id: @entry.category_id, description: @entry.description, external_id: "new-entry", occurred_on: @entry.occurred_on } }, as: :json
    end

    assert_response :created
  end

  test "should show entry" do
    get entry_url(@entry), as: :json
    assert_response :success
  end

  test "show includes the account, category and payee" do
    @entry.update!(payee: payees(:one))

    get entry_url(@entry), as: :json

    entry = response.parsed_body
    assert_equal({ "id" => accounts(:one).id, "name" => "Checking", "currency" => "USD" }, entry["account"])
    assert_equal({ "id" => categories(:one).id, "name" => "Groceries", "kind" => "spending" }, entry["category"])
    assert_equal({ "id" => payees(:one).id, "name" => "Grocer" }, entry["payee"])
  end

  test "should update entry" do
    patch entry_url(@entry), params: { entry: { account_id: @entry.account_id, amount_cents: @entry.amount_cents, category_id: @entry.category_id, description: @entry.description, external_id: @entry.external_id, occurred_on: @entry.occurred_on } }, as: :json
    assert_response :success
  end

  test "update changes the category and payee and returns them nested" do
    patch entry_url(@entry), params: { entry: { category_id: categories(:two).id, payee_id: payees(:one).id } }, as: :json

    assert_response :success
    entry = response.parsed_body
    assert_equal({ "id" => categories(:two).id, "name" => "Salary", "kind" => "income" }, entry["category"])
    assert_equal({ "id" => payees(:one).id, "name" => "Grocer" }, entry["payee"])
    assert_equal payees(:one), @entry.reload.payee
  end

  test "should destroy entry" do
    assert_difference("Entry.count", -1) do
      delete entry_url(@entry), as: :json
    end

    assert_response :no_content
  end

  private
    def entry_ids
      response.parsed_body.map { |entry| entry["id"] }
    end
end
