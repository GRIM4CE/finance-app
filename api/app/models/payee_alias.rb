class PayeeAlias < ApplicationRecord
  belongs_to :payee

  validates :pattern, presence: true, uniqueness: true

  after_create :name_matching_entries

  private
    def name_matching_entries
      Entry.where(description: pattern).update_all(payee_id: payee_id)
    end
end
