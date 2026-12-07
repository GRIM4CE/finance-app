class Payee < ApplicationRecord
  has_many :payee_aliases, dependent: :destroy
  has_many :entries, dependent: :nullify

  validates :name, presence: true, uniqueness: true

  scope :named_like, ->(term) { where("payees.name ILIKE ?", "%#{sanitize_sql_like(term)}%") }
  scope :with_entries_count, -> {
    left_joins(:entries).group(:id).select("payees.*, COUNT(entries.id) AS entries_count")
  }

  def description_counts
    entries.where.not(description: nil).group(:description).order(Arel.sql("COUNT(*) DESC"), :description).count
  end
end
