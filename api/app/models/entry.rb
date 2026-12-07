class Entry < ApplicationRecord
  belongs_to :account
  belongs_to :category, optional: true
  belongs_to :payee, optional: true

  validates :amount_cents, presence: true, numericality: { other_than: 0 }
  validates :occurred_on, presence: true
  validates :external_id, uniqueness: { scope: :account_id }, allow_nil: true

  scope :in_month, ->(month) { where(occurred_on: Date.strptime(month, "%Y-%m").all_month) }
  scope :uncategorized, -> { where(category_id: nil) }
  scope :between, ->(from, to) { where(occurred_on: from.to_date..to.to_date) }
  scope :spending, -> {
    left_joins(:category)
      .where("categories.kind = 'spending' OR (entries.category_id IS NULL AND entries.amount_cents < 0)")
  }
  scope :income, -> {
    left_joins(:category)
      .where("categories.kind = 'income' OR (entries.category_id IS NULL AND entries.amount_cents > 0)")
  }
end
