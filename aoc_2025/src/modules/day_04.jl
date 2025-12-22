module day_04

struct printingDept
  grid::Vector{Vector{String}}
  rolls::Vector{Tuple{Int,Int}}
  dims::Tuple{Int,Int}
end

function parse_input(filepath::String)::printingDept
  raw = readlines(filepath)
  grid = [split(line, "") for line in raw]
  rolls = []
  for i in eachindex(raw), j in eachindex(raw[1])
    raw[i][j] === '@' ? push!(rolls, (i, j)) : nothing
  end
  return printingDept(grid, rolls, (length(raw), length(raw[1])))
end

# Part 1 ----

function check_access(rolls::Vector{Tuple{Int,Int}}, grid::Vector{Vector{String}})::Set{Tuple{Int,Int}}
  neighbors = [(-1, -1), (0, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (0, 1), (1, 1)]
  accessible = Set{Tuple{Int,Int}}()
  for (i, j) in rolls
    num_rolls = 0
    for (di, dj) in neighbors
      ni, nj = i + di, j + dj
      if ni < 1 || ni > length(grid) || nj < 1 || nj > length(grid[1])
        continue
      else
        grid[ni][nj] === "@" ? num_rolls += 1 : nothing
      end
    end
    num_rolls < 4 ? push!(accessible, (i, j)) : nothing
  end
  return accessible
end

function part1(filepath::String)::Int
  dept = parse_input(filepath)
  return check_access(dept.rolls, dept.grid) |> length
end

# Part 2 ----

function remove_roll(grid::Vector{Vector{String}}, roll::Tuple{Int,Int})
  i, j = roll
  grid[i][j] = "."
  return grid
end

function clear_rolls(rolls::Vector{Tuple{Int,Int}}, grid::Vector{Vector{String}})
  init = length(rolls)
  while true
    clearable = check_access(rolls, grid)
    if isempty(clearable)
      break
    end
    for (i, j) in clearable
      deleteat!(rolls, findfirst(==((i, j)), rolls))
      grid = remove_roll(grid, (i, j))
    end
  end
  return init - length(rolls)
end

function part2(filepath::String)
  dept = parse_input(filepath)
  return clear_rolls(dept.rolls, dept.grid)
end

end # module day_04