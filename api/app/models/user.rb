class User < ApplicationRecord
  has_many :ownerships, dependent: :destroy
  has_many :accounts, through: :ownerships

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
end
