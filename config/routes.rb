Rails.application.routes.draw do
  get "dashboard/index"
  get "companies/index"
  # get "home/index"
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html
  root "home#index"

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/*
  get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker
  get "manifest" => "rails/pwa#manifest", as: :pwa_manifest

  resources :users, only: [ :create ] do
    collection do
      get :company_data  # GET /users/company_data?company_id=1
    end
  end
  get "/dashboard", to: "dashboard#index"
  post "/dashboard/create_comment", to: "dashboard#create_comment"


  get "/companies", to: "companies#index"
  # Defines the root path route ("/")
  # root "posts#index"
end
