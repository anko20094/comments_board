class BaseQuery
  class << self
    delegate :all, :count, to: :allocate
  end

  delegate :count, :take, to: :all

  def all
    raise NotImplementedError, 'You should implement this method in a child class.'
  end
end
