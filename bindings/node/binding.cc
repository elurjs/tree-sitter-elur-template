#include "tree_sitter/parser.h"
#include <napi.h>
#include "tree_sitter_elur_template.h"

namespace {

Napi::Object Init(Napi::Env env, Napi::Object exports) {
  exports["language"] = Napi::Function::New(env, [](const Napi::CallbackInfo& info) {
    return Napi::External<TSLanguage>::New(info.Env(), const_cast<TSLanguage*>(tree_sitter_elur_template()));
  });
  return exports;
}

NODE_API_MODULE(NODE_GYP_MODULE_NAME, Init)

}  // namespace
