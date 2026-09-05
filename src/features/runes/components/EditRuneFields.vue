<template>
  <table class="dataTable">
    <tr class="tr_data_table">
      <td class="td_data_table"><label for="name">Name:</label></td>
      <td class="td_data_table">
        <input
          id="name"
          type="text"
          v-bind="registerFormField?.('name')"
          :readonly="!isAuthenticated"
        />
      </td>
    </tr>

    <tr class="tr_data_table">
      <td class="td_data_table">
        <label for="runeShape">Shape</label>
      </td>
      <td class="td_data_table">
        <RuneShapeDropdownField
          :isAuthenticated
          fieldId="runeShape"
          :registerFormField
        />
      </td>
    </tr>

    <tr class="tr_data_table">
      <td class="td_data_table">
        <label for="weaponEffectText">When socketed in <b>Weapon</b></label>
      </td>
      <td class="td_data_table">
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

    <tr class="tr_data_table">
      <td class="td_data_table">
        <label for="shieldEffectText">When socketed in <b>Shield</b></label>
      </td>
      <td class="td_data_table">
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
