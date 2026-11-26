local fs = require("fs")
local json = require("json")
local millennium = require("millennium")

local appdata = os.getenv("APPDATA")
local directory = appdata and fs.join(appdata, "AltansarCurators") or millennium.get_install_path()
local path = fs.join(directory, "hide-original")
local hide_original = false

local function on_load()
    local file = io.open(path, "r")
    if file then
        hide_original = file:read("*a") == "true"
        file:close()
    end
    millennium.ready()
end

---@ffi
---@return string
function GetSettings()
    return json.encode({ success = true, hideOriginal = hide_original })
end

---@ffi
---@param hide_original_value boolean
---@return string
function SaveSettings(hide_original_value)
    if type(hide_original_value) ~= "boolean" then
        return json.encode({ success = false, error = "Expected a boolean setting." })
    end

    local ok, err = pcall(function()
        if not fs.is_directory(directory) then fs.create_directories(directory) end
        local file = assert(io.open(path, "w"))
        local written, write_error = file:write(tostring(hide_original_value))
        local closed, close_error = file:close()
        assert(written, write_error)
        assert(closed, close_error)
    end)
    if not ok then
        return json.encode({ success = false, error = tostring(err) })
    end

    hide_original = hide_original_value
    return json.encode({ success = true })
end

return {
    on_load = on_load,
    GetSettings = GetSettings,
    SaveSettings = SaveSettings,
}
