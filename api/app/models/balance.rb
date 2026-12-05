class Balance < ApplicationRecord
  belongs_to :account
  belongs_to :import, optional: true

  validates :amount_cents, presence: true
  validates :recorded_on, presence: true, uniqueness: { scope: :account_id }

  def previous
    account.balances.where(recorded_on: ...recorded_on).order(:recorded_on).last
  end

  def expected_cents
    earlier = previous
    return nil unless account.ledger? && earlier

    between = account.entries.where(occurred_on: earlier.recorded_on.next_day..recorded_on)
    earlier.amount_cents + between.sum(:amount_cents)
  end

  def difference_cents
    expected = expected_cents
    expected && amount_cents - expected
  end

  def reconciled?
    difference_cents&.zero?
  end
end
