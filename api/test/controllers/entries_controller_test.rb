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

  test "should update entry" do
    patch entry_url(@entry), params: { entry: { account_id: @entry.account_id, amount_cents: @entry.amount_cents, category_id: @entry.category_id, description: @entry.description, external_id: @entry.external_id, occurred_on: @entry.occurred_on } }, as: :json
    assert_response :success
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
