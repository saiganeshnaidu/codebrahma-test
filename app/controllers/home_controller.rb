class HomeController < ActionController::Base
  def index
    render "home/index"  # renders app/views/home/index.html.erb
  end
end
