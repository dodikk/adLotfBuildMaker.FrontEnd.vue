<template>
  <select
    :id="fieldId"
    v-bind="registerFormField?.(fieldId)"
    :readonly="!isAuthenticated"
    :disabled="!isAuthenticated"
  >
    <option value="strength_rune">Strength Rune</option>
    <option value="dexterity_rune">Dexterity Rune</option>
    <option value="radiance_rune">Radiance Rune</option>
    <option value="inferno_rune">Inferno Rune</option>
  </select>
</template>

<script setup lang="ts">
defineProps({
  isAuthenticated: Boolean,
  fieldId: String,
  //
  // TODO: fix "function in props" anti-pattern
  //       not sure yet how event would work with |v-bind=|
  // https://michaelnthiessen.com/pass-function-as-prop/
  //
  registerFormField: Function,
});
</script>
