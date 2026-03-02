<template>
  <v-app>
    <v-container>
      <v-form ref="form" v-model="valid">
        <v-card class="mb-6" outlined>
          <v-sheet color="blue darken-2" dark class="pa-2 text-center text-h6">Personal Information</v-sheet>

          <v-card-text>
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field v-model="personal.f_name" label="Father Name" outlined />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field v-model="personal.m_name" label="Mother Name" outlined />
              </v-col>
            </v-row>

            <v-row>
              <v-col>
                <v-textarea v-model="personal.address" label="Address" rows="3" outlined />
              </v-col>

              <v-col>
                <v-text-field v-model="personal.country" label="Country" outlined />
              </v-col>
              <v-col>
                <v-text-field v-model="personal.state" label="State" outlined />
              </v-col>
              <v-col>
                <v-text-field v-model="personal.pinCode" label="PinCode" outlined />
              </v-col>
              <v-col>
                <v-text-field v-model="personal.city" label="City" outlined />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>


        <v-card class="mb-6" outlined>
          <v-sheet color="blue darken-2" dark class="pa-2 text-center text-h6">
            Bank Information
          </v-sheet>

          <v-card-text>
            <v-row>
              <v-col>
                <v-select v-model="bank.incomeRange" :items="incomeOption" label="IncomeRange(based on year)"
                  placeholder="Select your annual income" outlined></v-select>
              </v-col>
              <v-col>
                <v-text-field v-model="bank.ifsc" label="IFSC" outlined />
              </v-col>
              <v-col>
                <v-text-field label="Bank Name" outlined />
              </v-col>
            </v-row>

            <v-row>
              <v-col>
                <v-text-field label="Branch Name" outlined />
              </v-col>
              <v-col>
                <v-text-field label="Bank Address" outlined />
              </v-col>
              <v-col>
                <v-text-field label="MICR" outlined />
              </v-col>
            </v-row>

            <v-row>
              <v-col>
                <v-text-field v-model="bank.accountNo" label="Account Number" outlined />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <v-card class="mb-6" outlined>
          <v-sheet color="blue darken-2" dark class="pa-2 text-center text-h6">
            Segment
          </v-sheet>

          <v-card-text>

            <v-row>
              <v-checkbox v-model="segment.nsc" label="NSC" />
              <v-checkbox v-model="segment.bsc" label="BSC" />
              <v-checkbox v-model="segment.mcx" label="MCX" />
            </v-row>
          </v-card-text>
          <v-row if="segment.mcx">
            <v-col>
              <v-file-input v-model="segment.file" label="Upload Bank Proof (Mandatory for MCX)" outlined
                prepend-icon="mdi-camera" accept="image/*,application/pdf"></v-file-input>
            </v-col>
          </v-row>

          <v-row justify="end" class="mt-4 px-3">
            <v-btn color="success" :disabled="!valid" @click="submitForm">Submit</v-btn>
          </v-row>
        </v-card>
      </v-form>
    </v-container>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      valid: false,
      incomeOption: [       // The options for the dropdown
        "Below 1 Lakh",
        "1-5 Lakhs",
        "5-10 Lakhs",
        "10-25 Lakhs",
        "Above 25 Lakhs"
      ],
      personal: {
        f_name: "",
        m_name: "",
        address: "",
        country: "",
        state: "",
        city: "",
        pinCode: "",
      },
      bank: {
        incomeRange: "",
        ifsc: "",
        accountNo: "",
      },
      segment: {
        nsc: false,
        bsc: false,
        mcx: false,
        file: null,
      },
    };
  },
  methods: {
    submitForm() {

      if (this.$refs.form.validate()) { // 1. Check if the user filled everything correctly
        if (this.segment.mcx && !this.segment.file) {
          alert("Please upload bank proof for MCX segment");
          return;
        }

        console.log("Register Successfully", this.$data);
        alert("Register Successfully! Verification ongoing (24hrs)");
      } else {
        console.log("Print the Error Message: Please fill all fields");
      }

    }
  }
};
</script>
