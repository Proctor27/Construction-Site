import React, { Component } from "react";

class AppUrl extends Component {
  static BaseURL = "http://127.0.0.1:8000/api";

  static SiteInfo = this.BaseURL + "/SiteInfo";
  static Project = this.BaseURL + "/Proj";
  static Service = this.BaseURL + "/Serv";
}

export default AppUrl;
