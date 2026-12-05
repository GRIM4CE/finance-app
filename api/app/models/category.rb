class Category < ApplicationRecord
  has_many :entries, dependent: :nullify

  enum :kind, {
    spending: "spending", income: "income", transfer: "transfer"
  }, validate: true

  validates :name, presence: true, uniqueness: true
end
