class Payee < ApplicationRecord
  has_many :payee_aliases, dependent: :destroy
  has_many :entries, dependent: :nullify

  validates :name, presence: true, uniqueness: true
end
