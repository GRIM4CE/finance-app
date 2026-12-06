class Account < ApplicationRecord
  has_many :ownerships, dependent: :destroy
  has_many :owners, through: :ownerships, source: :user
  has_many :entries, dependent: :destroy
  has_many :balances, dependent: :destroy
  has_many :imports, dependent: :destroy

  LEDGER_KINDS = %w[checking savings credit_card].freeze

  enum :kind, {
    checking: "checking", savings: "savings", credit_card: "credit_card",
    brokerage: "brokerage", retirement: "retirement", hsa: "hsa",
    mortgage: "mortgage", property: "property"
  }, validate: true

  validates :name, presence: true
  validates :currency, presence: true

  scope :active, -> { where(archived_at: nil) }

  def liability?
    credit_card? || mortgage?
  end
  alias_method :liability, :liability?

  def ledger?
    kind.in?(LEDGER_KINDS)
  end

  def balance_on(date)
    snapshot = balances.select { |b| b.recorded_on <= date }.max_by(&:recorded_on)
    base = snapshot&.amount_cents || 0
    return base unless ledger?

    later_entries = entries.where(occurred_on: ..date)
    later_entries = later_entries.where("occurred_on > ?", snapshot.recorded_on) if snapshot

    base + later_entries.sum(:amount_cents)
  end

  def current_balance
    balance_on(Date.current)
  end

  def balance_one_month_ago
    balance_on(Date.current.prev_month)
  end

  def balance_one_year_ago
    balance_on(Date.current.prev_year)
  end

  def balance_recorded_on
    balances.map(&:recorded_on).max
  end
end
