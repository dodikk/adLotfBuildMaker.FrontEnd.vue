<template>
  <table>
    <tr>
      <td><label for="name">Name:</label></td>
      <td>
        <input
          id="name"
          type="text"
          v-bind="registerFormField?.('name')"
          :readonly="!isAuthenticated"
        />
      </td>
    </tr>

    <tr>
      <td>
        <label for="runeShape">Shape</label>
      </td>
      <td>
        <RuneShapeDropdownField
          :isAuthenticated
          fieldId="runeShape"
          :registerFormField
        />
      </td>
    </tr>

    <tr>
      <td>
        <label for="weaponEffectText">When socketed in <b>Weapon</b></label>
      </td>
      <td>
        <textarea
          id="weaponEffectText"
          placeholder="Does this and that"
          rows="3"
          cols="50"
          v-bind="registerFormField?.('weaponEffectText')"
          :readonly="!isAuthenticated"
        />
      </td>
    </tr>

    <tr>
      <td>
        <label for="shieldEffectText">When socketed in <b>Shield</b></label>
      </td>
      <td>
        <textarea
          id="shieldEffectText"
          placeholder="Does this and that"
          rows="3"
          cols="50"
          v-bind="registerFormField?.('shieldEffectText')"
          :readonly="!isAuthenticated"
        />
      </td>
    </tr>
  </table>
</template>

<script setup lang="ts">
import RuneShapeDropdownField from "@/components/RuneShapeDropdownField.vue";

defineProps({
  isAuthenticated: Boolean,
  //
  // TODO: fix "function in props" anti-pattern
  //       not sure yet how event would work with |v-bind=|
  // https://michaelnthiessen.com/pass-function-as-prop/
  //
  registerFormField: Function,
});
</script>
