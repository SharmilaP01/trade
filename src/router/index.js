import Vue from "vue";
import VueRouter from "vue-router";
import PersonalView from "@/views/personalView.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "personalView",
    component: PersonalView,
  },
];

const router = new VueRouter({
  routes,
});

export default router;
