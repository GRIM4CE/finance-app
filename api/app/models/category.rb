class Category < ApplicationRecord
  COLOR_SLOTS = (1..21).map { |number| "series-#{number}" }.freeze

  has_many :entries, dependent: :nullify

  enum :kind, {
    spending: "spending", income: "income", transfer: "transfer"
  }, validate: true

  validates :name, presence: true, uniqueness: true
  validates :color_slot, inclusion: { in: COLOR_SLOTS }, allow_nil: true
end
