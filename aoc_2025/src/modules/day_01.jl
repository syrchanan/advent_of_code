module day_01

function parse_input(filepath::String)::Vector{Tuple{String,Int}}
  raw::Vector{String} = readlines(filepath)
  rots::Vector{Tuple{String,Int}} = [(String(m.captures[1]), parse(Int, m.captures[2])) for d in raw for m in [match(r"([A-Z])(\d+)", d)]]
  return rots
end

# Part 1 ----

function turn_dial(rots::Vector{Tuple{String,Int}}, init::Int=50, max::Int=100)::Int
  pos::Int = init
  out::Vector{Int} = Int[pos]
  for (dir, num) in rots
    if dir == "R"
      pos += num
    elseif dir == "L"
      pos -= num
    end
    pos = mod(pos, max)
    push!(out, pos)
  end
  return count(==(0), out)
end

function part1(filepath::String)
  turns = parse_input(filepath)
  return turn_dial(turns, 50, 100)
end

# Part 2 ----

function turn_dial_with_crosses(rots::Vector{Tuple{String,Int}}, init::Int=50, max::Int=100)::Int
  pos::Int = init
  crosses::Int = 0
  for (dir, num) in rots
    delta::Int = dir == "R" ? num : -num
    total::Int = pos + delta
    full_rots::Int = abs(trunc(delta / max))
    rem_rots::Int = delta % max
    if pos !== 0 && (pos + rem_rots <= 0 || pos + rem_rots >= 100)
      crosses += (full_rots + 1)
    else
      crosses += full_rots
    end
    pos = mod(total, max)
  end
  return crosses
end

function part2(filepath::String)
  turns = parse_input(filepath)
  return turn_dial_with_crosses(turns, 50, 100)
end

end # module day_01