module Comments
  class TextQuery < BaseQuery
    private attr_reader :query

    def initialize(params)
      @query = "%#{params[:query]}%"
    end

    def all
      Comment.where('LOWER(author) LIKE :q OR LOWER(content) LIKE :q', q: query)
    end
  end
end
