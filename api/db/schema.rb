# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_07_184315) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "accounts", force: :cascade do |t|
    t.string "name"
    t.string "kind"
    t.string "institution"
    t.string "currency"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "subtype"
    t.datetime "archived_at"
  end

  create_table "balances", force: :cascade do |t|
    t.bigint "account_id", null: false
    t.integer "amount_cents", null: false
    t.date "recorded_on", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.bigint "import_id"
    t.index ["account_id", "recorded_on"], name: "index_balances_on_account_id_and_recorded_on", unique: true
    t.index ["account_id"], name: "index_balances_on_account_id"
    t.index ["import_id"], name: "index_balances_on_import_id"
  end

  create_table "categories", force: :cascade do |t|
    t.string "name"
    t.string "kind"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "color_slot"
    t.index ["name"], name: "index_categories_on_name", unique: true
  end

  create_table "entries", force: :cascade do |t|
    t.bigint "account_id", null: false
    t.bigint "category_id"
    t.integer "amount_cents", null: false
    t.date "occurred_on", null: false
    t.string "description"
    t.string "external_id"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.bigint "payee_id"
    t.bigint "import_id"
    t.index ["account_id", "external_id"], name: "index_entries_on_account_id_and_external_id", unique: true
    t.index ["account_id"], name: "index_entries_on_account_id"
    t.index ["category_id"], name: "index_entries_on_category_id"
    t.index ["import_id"], name: "index_entries_on_import_id"
    t.index ["payee_id"], name: "index_entries_on_payee_id"
  end

  create_table "imports", force: :cascade do |t|
    t.bigint "account_id", null: false
    t.string "parser"
    t.string "filename"
    t.string "checksum"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["account_id", "checksum"], name: "index_imports_on_account_id_and_checksum", unique: true
    t.index ["account_id"], name: "index_imports_on_account_id"
  end

  create_table "ownerships", force: :cascade do |t|
    t.bigint "account_id", null: false
    t.bigint "user_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["account_id", "user_id"], name: "index_ownerships_on_account_id_and_user_id", unique: true
    t.index ["account_id"], name: "index_ownerships_on_account_id"
    t.index ["user_id"], name: "index_ownerships_on_user_id"
  end

  create_table "payee_aliases", force: :cascade do |t|
    t.bigint "payee_id", null: false
    t.string "pattern", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["pattern"], name: "index_payee_aliases_on_pattern", unique: true
    t.index ["payee_id"], name: "index_payee_aliases_on_payee_id"
  end

  create_table "payees", force: :cascade do |t|
    t.string "name", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_payees_on_name", unique: true
  end

  create_table "users", force: :cascade do |t|
    t.string "name"
    t.string "email"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  add_foreign_key "balances", "accounts"
  add_foreign_key "balances", "imports"
  add_foreign_key "entries", "accounts"
  add_foreign_key "entries", "categories"
  add_foreign_key "entries", "imports"
  add_foreign_key "entries", "payees"
  add_foreign_key "imports", "accounts"
  add_foreign_key "ownerships", "accounts"
  add_foreign_key "ownerships", "users"
  add_foreign_key "payee_aliases", "payees"
end
