module day_08

filepath = "aoc_2025/src/data/08_sample.txt"

function parse_input(filepath::String)::Vector{Vector{Int}}
  lines = readlines(filepath)
  return [parse.(Int, line) for line ∈ split.(lines, ",")]
end

# Part 1 ----

function euc_dist(a::Vector{Int}, b::Vector{Int})::Float64
  return √(sum((a .- b) .^ 2))
end

function find_root(box_id::Int, parent_map::Dict{Int,Int})::Int
  while parent_map[box_id] != box_id
    box_id = parent_map[box_id]
  end
  return box_id
end

function connect_boxes!(from::Int, to::Int, parent_map::Dict{Int,Int})
  # get roots
  from_root = find_root(from, parent_map)
  to_root = find_root(to, parent_map)

  # if the root IDs are equal, then they are already in the same tree
  if from_root !== to_root
    parent_map[from_root] = to_root
  end
end

function order_boxes(boxes::Vector{Vector{Int}})::Vector{@NamedTuple{dist::Float64, from::Int, to::Int}}
  all_dist = Vector{@NamedTuple{dist::Float64, from::Int, to::Int}}()
  # calc all pairwise distances
  for from ∈ 1:length(boxes)
    for to ∈ from+1:length(boxes)
      push!(all_dist, (dist=euc_dist(boxes[from], boxes[to]), from=from, to=to))
    end
  end
  return sort!(all_dist, by=first)
end

function create_circuits(boxes::Vector{Vector{Int}}, max_attempts::Int=1000)::Vector{Int}
  ordered_boxes = order_boxes(boxes)
  parent_map = Dict{Int,Int}(i => i for i ∈ 1:length(boxes))
  n_connex = 0

  # connect boxes until max_attempts is reached
  for connex in ordered_boxes
    connect_boxes!(connex.from, connex.to, parent_map)
    n_connex += 1
    if n_connex >= max_attempts
      break
    end
  end

  # count unique roots (IDs for each circuit)
  roots = [find_root(i, parent_map) for i ∈ 1:length(boxes)]
  return [count(==(r), roots) for r ∈ unique(roots)]

end

function part1(filepath::String)::Int
  boxes = parse_input(filepath)
  circuits = create_circuits(boxes, 1000)
  return sort(circuits, rev=true)[1:3] |> prod
end

# Part 2 ----

function part2(filepath::String)::Int
  boxes = parse_input(filepath)
  return boxes
end

end # module day_08