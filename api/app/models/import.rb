class Import < ApplicationRecord
  belongs_to :account
  has_many :entries, dependent: :destroy
  has_many :balances, dependent: :destroy

  validates :checksum, uniqueness: { scope: :account_id }, allow_nil: true
end
