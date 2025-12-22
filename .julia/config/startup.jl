try
  using Revise
catch e
  @warn "Error initializing Revise.jl" exception = (e, catch_backtrace())
end