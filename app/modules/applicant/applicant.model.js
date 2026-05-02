module.exports = (sequelize, DataTypes) => {
  const Applicant = sequelize.define("Applicant", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    passportNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    nationality: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    gender: {
      type: DataTypes.ENUM("male", "female", "other"),
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { isEmail: true },
    },
    destinationCountry: {
      type: DataTypes.ENUM(
        "saudi_arabia",
        "uae",
        "qatar",
        "kuwait",
        "oman",
        "bahrain",
        "yemen",
      ),
      allowNull: false,
    },
    travelPurpose: {
      type: DataTypes.ENUM("employment", "residency", "family", "other"),
      allowNull: false,
      defaultValue: "employment",
    },
    status: {
      type: DataTypes.ENUM("draft", "registered", "appointed", "reported", "cancelled"),
      allowNull: false,
      defaultValue: "registered",
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  });

  return Applicant;
};
