class PayeeAlias < ApplicationRecord
  belongs_to :payee

  validates :pattern, presence: true, uniqueness: true
end
