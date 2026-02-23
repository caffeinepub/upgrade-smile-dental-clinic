import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type AppointmentRequest = {
    patientName : Text;
    appointmentType : Text;
    insuranceProvider : ?Text;
    preferredDateTime : Text;
    contactEmail : Text;
  };

  module AppointmentRequest {
    public func compare(req1 : AppointmentRequest, req2 : AppointmentRequest) : Order.Order {
      Text.compare(req1.patientName, req2.patientName);
    };
  };

  let appointmentsList = List.empty<AppointmentRequest>();

  public shared ({ caller }) func submitAppointmentRequest(
    patientName : Text,
    typeOfAppointment : Text,
    insuranceProvider : Text,
    preferredDateTime : Text,
    contactEmail : Text,
  ) : async () {
    if (patientName.isEmpty()) {
      Runtime.trap("Patient name cannot be empty.");
    };
    if (typeOfAppointment.isEmpty()) {
      Runtime.trap("Type of appointment cannot be empty.");
    };
    if (preferredDateTime.isEmpty()) {
      Runtime.trap("Preferred date and time cannot be empty.");
    };
    if (contactEmail.isEmpty()) {
      Runtime.trap("Contact email cannot be empty.");
    };

    let newRequest : AppointmentRequest = {
      patientName;
      appointmentType = typeOfAppointment;
      insuranceProvider = if (insuranceProvider.isEmpty()) { null } else {
        ?insuranceProvider;
      };
      preferredDateTime;
      contactEmail;
    };

    appointmentsList.add(newRequest);
  };

  public query ({ caller }) func getAllAppointments() : async [AppointmentRequest] {
    appointmentsList.toArray().sort();
  };
};
