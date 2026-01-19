#include <iostream>
#include <napi.h>
#include <string>
#include <vector>

// #include <sys/reboot.h> // Linux only
// #include <sys/mount.h>  // Linux only
// #include <unistd.h>     // Linux only

/**
 * OmniOS System Core Native Module
 * Provides low-level hardware access to the Node.js layer.
 */

// --------------------------------------------------------------------------------
// Hardware Helpers (Simulated for Cross-Platform Dev)
// --------------------------------------------------------------------------------

// Power Management
Napi::Value RebootSystem(const Napi::CallbackInfo &info) {
  Napi::Env env = info.Env();
  std::cout << "[SystemCore] REBOOT initiated..." << std::endl;
  // LINUX IMPLEMENTATION:
  // sync();
  // reboot(RB_AUTOBOOT);
  return Napi::Boolean::New(env, true);
}

Napi::Value ShutdownSystem(const Napi::CallbackInfo &info) {
  Napi::Env env = info.Env();
  std::cout << "[SystemCore] SHUTDOWN initiated..." << std::endl;
  // LINUX IMPLEMENTATION:
  // sync();
  // reboot(RB_POWER_OFF);
  return Napi::Boolean::New(env, true);
}

// Filesystem
Napi::Value MountDisk(const Napi::CallbackInfo &info) {
  Napi::Env env = info.Env();

  if (info.Length() < 2 || !info[0].IsString() || !info[1].IsString()) {
    Napi::TypeError::New(env, "Expected device and mountpoint strings")
        .ThrowAsJavaScriptException();
    return env.Null();
  }

  std::string device = info[0].As<Napi::String>();
  std::string mountpoint = info[1].As<Napi::String>();

  std::cout << "[SystemCore] Mounting " << device << " to " << mountpoint
            << std::endl;
  // LINUX IMPLEMENTATION:
  // mkdir(mountpoint.c_str(), 0755);
  // int ret = mount(device.c_str(), mountpoint.c_str(), "ext4", 0, "");
  // return Napi::Boolean::New(env, ret == 0);

  return Napi::Boolean::New(env, true);
}

// Battery Status (Reads /sys/class/power_supply)
Napi::Value GetBatteryStatus(const Napi::CallbackInfo &info) {
  Napi::Env env = info.Env();
  Napi::Object status = Napi::Object::New(env);

  // Mock Values (In real OS, read file content from
  // /sys/class/power_supply/BAT0/capacity)
  status.Set("hasBattery", true);
  status.Set("percentage", 85);
  status.Set("isCharging", false);

  return status;
}

// Existing Disk Functions
Napi::Value GetDiskList(const Napi::CallbackInfo &info) {
  Napi::Env env = info.Env();
  Napi::Array disks = Napi::Array::New(env);

  Napi::Object disk1 = Napi::Object::New(env);
  disk1.Set("device", "/dev/sda");
  disk1.Set("model", "Samsung SSD 860 EVO");
  disk1.Set("size", "500GB");
  disk1.Set("type", "SSD");
  disks.Set(uint32_t(0), disk1);

  return disks;
}

Napi::Value PartitionDisk(const Napi::CallbackInfo &info) {
  Napi::Env env = info.Env();
  if (info.Length() < 1 || !info[0].IsString()) {
    Napi::TypeError::New(env, "Device path must be a string")
        .ThrowAsJavaScriptException();
    return env.Null();
  }
  Napi::Object result = Napi::Object::New(env);
  result.Set("success", true);
  result.Set("message", "Partitioning simulated successfully");
  return result;
}

Napi::Value GetSystemInfo(const Napi::CallbackInfo &info) {
  Napi::Env env = info.Env();
  Napi::Object sysInfo = Napi::Object::New(env);
  sysInfo.Set("kernel", "Linux 6.6.1-omnios-amd64");
  sysInfo.Set("memory", "16384 MB");
  sysInfo.Set("cpu", "Intel(R) Core(TM) i9-13900K");
  return sysInfo;
}

// --------------------------------------------------------------------------------
// Init
// --------------------------------------------------------------------------------

Napi::Object Init(Napi::Env env, Napi::Object exports) {
  exports.Set(Napi::String::New(env, "getDiskList"),
              Napi::Function::New(env, GetDiskList));
  exports.Set(Napi::String::New(env, "partitionDisk"),
              Napi::Function::New(env, PartitionDisk));
  exports.Set(Napi::String::New(env, "getSystemInfo"),
              Napi::Function::New(env, GetSystemInfo));

  // New Exports
  exports.Set(Napi::String::New(env, "rebootSystem"),
              Napi::Function::New(env, RebootSystem));
  exports.Set(Napi::String::New(env, "shutdownSystem"),
              Napi::Function::New(env, ShutdownSystem));
  exports.Set(Napi::String::New(env, "mountDisk"),
              Napi::Function::New(env, MountDisk));
  exports.Set(Napi::String::New(env, "getBatteryStatus"),
              Napi::Function::New(env, GetBatteryStatus));

  return exports;
}

NODE_API_MODULE(system_core, Init)
