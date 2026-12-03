import type { PROCEDURE_TYPE } from '../../types';

/** Date the bulk of this procedure's rule text was last published.
 *  Individual rules override it with their own `lastmod`. */
export const LASTMOD_CRIMINAL_PROCEDURE = '2025-05-12';

export const DATA_CRIMINAL_PROCEDURE: PROCEDURE_TYPE[] = [
	{
		id: 'I',
		name: 'SCOPE, PURPOSE, AND CONSTRUCTION',
		rules: [
			{
				slug: 'rule-1',
				id: 'RULE 1',
				name: 'TITLE, SCOPE, AND APPLICATION OF RULES',
				description:
					'(a) Title.\n(b) Scope; Application.\n(c) Procedure When None Specified.\n(d) Forms.\n(e) Effective Date of These Rules.\n(f) Effective Date of Amendments.'
			},
			{
				slug: 'rule-2',
				id: 'RULE 2',
				name: 'PURPOSE AND CONSTRUCTION'
			}
		]
	},
	{
		id: 'II',
		name: 'PRELIMINARY PROCEEDINGS',
		rules: [
			{
				slug: 'rule-3',
				lastmod: '2026-08-05',
				id: 'RULE 3',
				name: 'THE COMPLAINT',
				description:
					'(a) Nature and Contents.\n(b) How Made.\n(c) Surplusage.\n(d) Amendment of Complaint.\n(e) Arrest Tracking Number (ATN) and Charge Tracking Number (CTN).\n(f) State Identification Number.\n(g) Statute Sequence Number.'
			},
			{
				slug: 'rule-4',
				lastmod: '2026-08-05',
				id: 'RULE 4',
				name: 'ARREST WARRANT OR SUMMONS',
				description:
					'(a) Definitions.\n(b) Grounds for Issuance of Arrest Warrant or Summons.\n(c) Who May Issue Arrest Warrant or Summons.\n(d) Content of Arrest Warrant or Summons.\n(e) Arrest Warrant Request Made by Applicant Outside the Presence of the Court or Justice of the Peace.\n(f) Management of Electronic or Paper Arrest Warrant.\n(g) Execution of Electronic or Paper Arrest Warrant or Service of Summons.\n(h) Return of Electronic or Paper Arrest Warrant or Summons.'
			},
			{
				slug: 'rule-4a',
				lastmod: '2026-12-02',
				id: 'RULE 4A',
				name: 'PROBABLE CAUSE DETERMINATION UPON WARRANTLESS ARREST FOR ANY CRIME',
				description: '(a) Timing: Required Findings.\n(b) Evidence.\n(c) Record.'
			},
			{
				slug: 'rule-5',
				id: 'RULE 5',
				name: 'INITIAL PROCEEDINGS IN THE UNIFIED CRIMINAL DOCKET',
				description:
					'(a) Initial Appearance Before the Court.\n(b) Initial Statement of Rights by the Court.\n(c) Further Statement of Rights by the Court With Respect to Class C or Higher Crimes in the Absence of an Indictment or Information.\n(d) Pleas at Initial Appearance.\n(e) Assignment of Counsel.'
			}
		]
	},
	{
		id: 'III',
		name: 'INDICTMENT AND INFORMATION',
		rules: [
			{
				slug: 'rule-6',
				id: 'RULE 6',
				name: 'THE GRAND JURY',
				description:
					'(a) Number of Grand Jurors.\n(b) Objections to Grand Jury and to Grand Jurors.\n(c) Foreperson and Deputy Foreperson.\n(d) Presence During Proceedings.\n(e) General Rule of Secrecy.\n(f) Recording of Proceedings.\n(g) Procedure for Preparation and Disclosure of Transcript.\n(h) Disclosure for Certain Law Enforcement Purposes.\n(i) Finding and Return of Indictment.\n(j) Excuse.'
			},
			{
				slug: 'rule-7',
				id: 'RULE 7',
				name: 'THE INDICTMENT AND THE INFORMATION',
				description:
					'(a) Use of Indictment, Information or Complaint.\n(b) Waiver of Indictment.\n(c) Nature and Contents.\n(d) Surplusage.\n(e) Amendment of Indictment or Information.\n(f) Arrest Tracking Number (ATN) and Charge Tracking Number (CTN).\n(g) State Identification Number.\n(h) Statute Sequence Number.'
			},
			{
				slug: 'rule-8',
				id: 'RULE 8',
				name: 'JOINDER OF CRIMES AND OF DEFENDANTS',
				description:
					'(a) Joinder of Crimes.\n(b) Joinder of Defendants.\n(c) Trial Together of Indictments, Informations or Complaints.\n(d) Relief From Prejudicial Joinder'
			},
			{
				slug: 'rule-9',
				id: 'RULE 9',
				name: '[RESERVED]'
			}
		]
	},
	{
		id: 'IV',
		name: 'ARRAIGNMENT AND PREPARATION FOR TRIAL',
		rules: [
			{
				slug: 'rule-10',
				id: 'RULE 10',
				name: 'ARRAIGNMENT'
			},
			{
				slug: 'rule-11',
				id: 'RULE 11',
				name: 'PLEAS; SPECIAL CIRCUMSTANCES AS TO ACCEPTANCE OF CERTAIN PLEAS; NOTICE TO NONCITIZENS OF POTENTIAL ADVERSE IMMIGRATION CONSEQUENCES OF A PLEA',
				description:
					'(a) Pleas for Any Crime.\n(b) Prerequisites to Accepting a Plea of Guilty or Nolo Contendere to a Class C or Higher Crime.\n(c) Ensuring That the Plea Is Made Knowingly.\n(d) Ensuring That the Plea Is Voluntary.\n(e) Ensuring That There Is a Factual Basis for the Plea.\n(f) Acceptance of a Plea of Guilty to a Class C or Higher Crime Prior to Indictment.\n(g) Prerequisites to Accepting a Plea of Guilty or Nolo Contendere to a Class D or Class E Crime From an Unrepresented Defendant.\n(h) Potential Adverse Immigration Consequences to Noncitizens of a Plea to Any Crime.\n(i) Transfer for Plea and Sentence.\n(j) Acceptance of Guilty Plea by the Clerk to a Charge Punishable by a Fine.'
			},
			{
				slug: 'rule-11a',
				id: 'RULE 11A',
				name: 'PLEA AGREEMENTS',
				description:
					'(a) In General.\n(b) Notice of Plea Agreement.\n(c) Statement of Reasons in the Case of a Class C or Higher Crime.\n(d) Acceptance or Rejection by the Court of Recommendation Included in Plea Agreement.\n(e) Withdrawal of Plea Upon Rejection of Recommendation.\n(f) Compliance With Plea Agreement.\n(g) Inadmissibility of Pleas, Offers of Pleas, and Related Statements.\n(h) Acceptance of a Negotiated Plea of Not Criminally Responsible by Reason of Insanity.'
			},
			{
				slug: 'rule-11b',
				id: 'RULE 11B',
				name: 'FILING AGREEMENTS',
				description:
					'(a) In General.\n(b) Court Approval Unnecessary.\n(c) Disposition During or at Expiration of Filing Period.\n(d) Special Reservations in the Filing Agreement.'
			},
			{
				slug: 'rule-12',
				id: 'RULE 12',
				name: 'PLEADINGS AND MOTIONS BEFORE TRIAL; DEFENSES AND OBJECTIONS',
				description:
					'(a) Pleadings and Motions.\n(b) Motion Raising Defenses and Objections.\n(c) Motion In Limine.'
			},
			{
				slug: 'rules-13-14',
				id: 'RULES 13 AND 14',
				name: '[RESERVED]'
			},
			{
				slug: 'rule-15',
				id: 'RULE 15',
				name: 'DEPOSITIONS',
				description:
					'(a) When Taken.\n(b) Notice of Taking.\n(c) Defendant’s Counsel.\n(d) How Taken.\n(e) Use.\n(f) Objections to Admissibility.\n(g) At the Instance of the State or Witness.'
			},
			{
				slug: 'rule-16',
				id: 'RULE 16',
				name: 'DISCOVERY BY THE DEFENDANT',
				description:
					'(a) Automatic Discovery.\n(b) Time for Providing Automatic Discovery.\n(c) Discovery Upon Request.\n(d) Discovery Pursuant to Court Order.\n(e) Sanctions for Noncompliance.'
			},
			{
				slug: 'rule-16a',
				lastmod: '2026-08-05',
				id: 'RULE 16A',
				name: 'DISCOVERY BY THE STATE',
				description:
					'(a) Automatic Discovery. Notice of Intention to Introduce Expert Testimony as to the Defendant’s Mental State.\n(b) Discovery Upon Request.\n(c) Discovery Pursuant to Court Order.\n(d) Sanctions for Noncompliance.'
			},
			{
				slug: 'rule-17',
				id: 'RULE 17',
				name: 'SUBPOENA FOR ATTENDANCE OF WITNESSES',
				description:
					'(a) For Attendance of Witnesses; Form; Issuance.\n(b) Indigent Defendants. \n(c) For Production of Documentary Evidence and of Tangible Objects.\n(d) Privileged or Protected Documentary Evidence.\n(e) Service.\n(f) Place of Service.\n(g) For Taking Deposition; Place of Examination.\n(h) Enforcement of Subpoena.\n(i) Grand Jury Proceedings.'
			},
			{
				slug: 'rule-17a',
				id: 'RULE 17A',
				name: 'SUBPOENA FOR PRODUCTION OF DOCUMENTARY EVIDENCE OR TANGIBLE OBJECTS BY A NONPARTY',
				description:
					'(a) Subpoena to Produce Documentary Evidence or Tangible Objects.\n(b) Service.\n(c) Notice to Adverse Party.\n(d) Motion to Quash or Modify Subpoena.\n(e) Sanction for Noncompliance.\n(f) Privileged or Protected Documentary Evidence.\n(g) Grand Jury Proceedings.'
			},
			{
				slug: 'rule-18',
				id: 'RULE 18',
				name: 'DISPOSITIONAL CONFERENCE',
				description:
					'(a) Appearance required.\n(b) Participation.\n(c) Content of Discussions Inadmissible.\n(d) Agreement; Plea.\n(e) No Agreement; Subsequent Proceedings.\n(f) No Agreement; Inquiry Regarding Indictment.'
			},
			{
				slug: 'rules-19-20',
				id: 'RULE 19 AND 20',
				name: '[RESERVED]'
			}
		]
	},
	{
		id: 'V',
		name: 'TRIAL',
		rules: [
			{
				slug: 'rule-21',
				id: 'RULE 21',
				name: 'PLACE OF TRIAL',
				description: '(a) Venue.\n(b) Change of Venue.'
			},
			{
				slug: 'rule-22',
				id: 'RULE 22',
				name: '[RESERVED]'
			},
			{
				slug: 'rule-23',
				id: 'RULE 23',
				name: 'TRIAL BY JURY OR BY THE COURT',
				description:
					'(a) Trial by Jury; Waiver.\n(b) Jury of Fewer Than 12.\n(c) Trial Without a Jury.'
			},
			{
				slug: 'rule-24',
				id: 'RULE 24',
				name: 'TRIAL JURORS',
				description:
					'(a) Examination of Jurors.\n(b) Challenges for Cause.\n(c) Peremptory Challenges.\n(d) Alternate Jurors.\n(e) Sequestration of the Jury.\n(f) Note-Taking by Jurors.'
			},
			{
				slug: 'rule-25',
				lastmod: '2026-08-05',
				id: 'RULE 25',
				name: 'INABILITY OF A JUDGE TO PROCEED; RECUSAL',
				description:
					'(a) Inability to Proceed.\n(b) Recusal.\n(c) Waiver of Recusal by the Parties.\n(d) Appeal.'
			},
			{
				slug: 'rule-25a',
				id: 'RULE 25A',
				name: 'SCHEDULING AND CONTINUANCES',
				description:
					'(a) Definitions.\n(b) Assignment for Trial.\n(c) Continuances.\n(d) Protections.'
			},
			{
				slug: 'rule-26',
				id: 'RULE 26',
				name: 'EVIDENCE',
				description:
					'(a) Form.\n(b) Examination of Witnesses.\n(c) Order of Evidence.\n(d) Attorney Not to be Witness.\n(e) Allegation of Prior Conviction; Procedure.\n(f) Marking of Exhibits; Insurance for Valuable Exhibits.\n(g) Election by Unrepresented Defendant.'
			},
			{
				slug: 'rule-27',
				id: 'RULE 27',
				name: 'ELECTRONIC SOUND RECORDING AND TRANSCRIPTION OF PROCEEDINGS',
				description: '(a) Proceedings Recorded.\n(b) Expenses.'
			},
			{
				slug: 'rule-28',
				id: 'RULE 28',
				name: 'COURT-APPOINTED INTERPRETERS AND TRANSLATORS'
			},
			{
				slug: 'rule-29',
				id: 'RULE 29',
				name: 'MOTION FOR ACQUITTAL',
				description: '(a) Motion for Judgment of Acquittal.\n(b) Motion After Discharge of Jury.'
			},
			{
				slug: 'rule-30',
				id: 'RULE 30',
				name: 'ARGUMENT OF COUNSEL; INSTRUCTIONS TO JURY',
				description: '(a) Time for Argument.\n(b) Instructions to Jury.'
			},
			{
				slug: 'rule-31',
				id: 'RULE 31',
				name: 'JURY VERDICT',
				description:
					'(a) Return.\n(b) Several Defendants.\n(c) Poll of Jury.\n(d) Verdict on Nonbusiness Days and After Hours.'
			}
		]
	},
	{
		id: 'VI',
		name: 'JUDGMENT',
		rules: [
			{
				slug: 'rule-32',
				id: 'RULE 32',
				name: 'SENTENCE AND JUDGMENT',
				description:
					'(a) Sentence.\n(b) Judgment.\n(c) Presentence Investigation and Report.\n(d) Withdrawal of Plea of Guilty or Nolo Contendere.'
			},
			{
				slug: 'rule-33',
				id: 'RULE 33',
				name: 'NEW TRIAL'
			},
			{
				slug: 'rule-34',
				id: 'RULE 34',
				name: 'ARREST OF JUDGMENT'
			},
			{
				slug: 'rule-35',
				id: 'RULE 35',
				name: 'CORRECTION OR REDUCTION OF SENTENCE',
				description:
					'(a) Correction of Sentence.\n(b) Reduction of Sentence Before Commencement of Execution.\n(c) Reduction of Sentence After Commencement of Execution.\n(d) Definitions.\n(e) Power of Trial Court Pending an Appeal.\n(f) Appeal by Defendant.\n(g) Appeal by State.'
			}
		]
	},
	{
		id: 'VII',
		name: 'REVIEW BY APPEAL OR PETITION',
		rules: [
			{
				slug: 'rule-36',
				id: 'RULE 36',
				name: 'APPEALS; PETITIONS',
				description:
					'(a) Limited Review by Appeal or Petition in the Unified Criminal Docket.\n' +
					'(b) De Novo Review of Preconviction Bail Set by Judicial Officer for a Crime Bailable as of Right.\n' +
					'(c) Review of Bail by or Appeal to a Single Justice of the Supreme Judicial Court.\n' +
					'(d) Discretionary Appeal to the Law Court.\n' +
					'(e) Appeal to the Law Court from a Rule 35 Adverse Ruling.\n' +
					'(f) Appeal to the Law Court in Juvenile Crime Proceedings.'
			},
			{
				slug: 'rule-37',
				id: 'RULE 37',
				name: '[RESERVED]'
			},
			{
				slug: 'rule-38',
				id: 'RULE 38',
				name: 'STAY OF EXECUTION OF SENTENCE',
				description:
					'(a) Sentence Involving Imprisonment, Probation, Supervised Release, or Administrative Release.\n' +
					'(b) Sentence Involving Alternatives Other than Imprisonment, Probation, Supervised Release, or Administrative Release.\n' +
					'(c) Automatic Termination of Stay.\n' +
					'(d) Surrender of Defendant Following Automatic Termination of Stay.'
			},
			{
				slug: 'rule-39',
				id: 'RULE 39',
				name: '[RESERVED]'
			}
		]
	},
	{
		id: 'VIII',
		name: 'SUPPLEMENTARY AND SPECIAL PROCEEDINGS',
		rules: [
			{
				slug: 'rule-40',
				id: 'RULE 40',
				name: '[RESERVED]'
			},
			{
				slug: 'rule-41',
				id: 'RULE 41',
				name: 'SEARCH AND SEIZURE',
				description:
					'(a) Scope.\n' +
					'(b) Authority to Issue a Search Warrant.\n' +
					'(c) Grounds for Issuance of a Search Warrant.\n' +
					'(d) Definition of Property.\n' +
					'(e) Requesting a Search Warrant.\n' +
					'(f) Issuing a Search Warrant.\n' +
					'(g) Execution and Return with Inventory.\n' +
					'(h) Return of Papers to Clerk.\n' +
					'(i) Attorney for State to File Notice.\n' +
					'(j) Motion for Return of Property.'
			},
			{
				slug: 'rule-41a',
				id: 'RULE 41A',
				name: 'MOTION TO SUPPRESS EVIDENCE',
				description:
					'(a) Grounds of Motion.\n' +
					'(b) Time of Making Motion.\n' +
					'(c) Hearing.\n' +
					'(d) Order.'
			},
			{
				slug: 'rule-41b',
				id: 'RULE 41B',
				name: 'SPECIAL PROVISIONS FOR SEARCHES AND SEIZURES OF CERTAIN KINDS OF PROPERTY',
				description:
					'(a) Electronically Stored Information.\n' +
					'(b) Information derived from a tracking device.\n' +
					'(c) Cell Phone or Other Electronic Device Location Information.\n' +
					'(d) Cell Phone or Other Portable Electronic Device Content Information.'
			},
			{
				slug: 'rule-41c',
				id: 'RULE 41C',
				name: 'SEARCH WARRANT REQUEST MADE BY APPLICANT OUTSIDE THE PRESENCE OF THE COURT OR JUSTICE OF THE PEACE',
				description:
					'(a) In General.\n' + '(b) Procedures to be Applied.\n' + '(c) Suppression Limited.'
			},
			{
				slug: 'rule-42',
				id: 'RULE 42',
				name: 'CONTEMPT PROCEEDINGS'
			}
		]
	},
	{
		id: 'IX',
		name: 'GENERAL PROVISIONS',
		rules: [
			{
				slug: 'rule-43',
				id: 'RULE 43',
				name: 'PRESENCE OF THE DEFENDANT'
			},
			{
				slug: 'rule-43a',
				id: 'RULE 43A',
				name: 'PHYSICAL RESTRAINT OF JUVENILES'
			},
			{
				slug: 'rule-44',
				id: 'RULE 44',
				name: 'RIGHT TO AND ASSIGNMENT OF COUNSEL',
				description:
					'(a) Assignment of Counsel.\n' +
					'(b) Determination of Indigency.\n' +
					'(c) Compensation of Counsel.\n' +
					'(d) Appearance of Defense Counsel.\n' +
					'(e) Bar Registration Number.'
			},
			{
				slug: 'rule-44a',
				id: 'RULE 44A',
				name: 'PROCEDURE FOR DETERMINATION OF INDIGENCY AFTER VERDICT OR FINDING',
				description: '(a) Petition and Hearing.\n' + '(b) Order.\n' + '(c) Review.'
			},
			{
				slug: 'rule-44b',
				id: 'RULE 44B',
				name: 'WITHDRAWAL OF COUNSEL'
			},
			{
				slug: 'rule-44c',
				id: 'RULE 44C',
				name: 'APPLICATION TO MAINE COMMISSION ON INDIGENT LEGAL SERVICES FOR FUNDS FOR EXPERT OR INVESTIGATIVE ASSISTANCE FOR INDIGENT DEFENDANT'
			},
			{
				slug: 'rule-45',
				id: 'RULE 45',
				name: 'TIME',
				description:
					'(a) Computation.\n' +
					'(b) Enlargement.\n' +
					'(c) Unaffected by Expiration of Term.\n' +
					'(d) For Motions; Affidavits.\n' +
					'(e) Additional Time After Service by Mail.'
			},
			{
				slug: 'rule-46',
				id: 'RULE 46',
				name: 'CERTAIN PROCEDURAL PROVISIONS GOVERNING BAIL',
				description:
					'(a) In General.\n' +
					'(b) Bail by a Bail Commissioner.\n' +
					'(c) Bail Given on Appeal; Place of Deposit.\n' +
					'(d) Redetermination of Bail by Another Justice or Judge.\n' +
					'(e) Review of Bail by or Appeal to a Single Justice of the Supreme Judicial Court.\n' +
					'(f) Statement to Person Offering Surety for a Defendant.\n' +
					'(g) Forfeiture.\n' +
					'(h) Exoneration.\n' +
					'(i) Bail for Witness.'
			},
			{
				slug: 'rule-47',
				id: 'RULE 47',
				name: 'MOTIONS AND MOTION DAY',
				description:
					'(a) Motions.\n' +
					'(b) Motion Day.\n' +
					'(c) Motion for Enlargement of Time or for Continuance.'
			},
			{
				slug: 'rule-48',
				id: 'RULE 48',
				name: 'DISMISSAL',
				description: '(a) By the Attorney for the State.\n' + '(b) By the Court.'
			},
			{
				slug: 'rule-49',
				id: 'RULE 49',
				name: 'SERVICE AND FILING OF PAPERS',
				description:
					'(a) Service: When Required.\n' +
					'(b) Service: How Made.\n' +
					'(c) Notice of Orders.\n' +
					'(d) Filing.\n' +
					'(e) Form of Papers.\n' +
					'(f) Condensed Transcripts.'
			},
			{
				slug: 'rule-50',
				id: 'RULE 50',
				name: 'CLERICAL MISTAKES'
			},
			{
				slug: 'rule-51',
				id: 'RULE 51',
				name: 'EXCEPTIONS UNNECESSARY'
			},
			{
				slug: 'rule-52',
				id: 'RULE 52',
				name: 'HARMLESS ERROR AND OBVIOUS ERROR',
				description: '(a) Harmless Error.\n' + '(b) Obvious Error.'
			},
			{
				slug: 'rule-53',
				id: 'RULE 53',
				name: 'BOOKS AND RECORDS KEPT BY THE CLERK AND ENTRIES THEREIN',
				description:
					'(a) Unified Criminal Docket.\n' +
					'(b) Custody of Papers by Clerk.\n' +
					'(c) Other Books and Records.'
			},
			{
				slug: 'rule-53a',
				id: 'RULE 53A',
				name: 'CUSTODY OF NONDOCUMENTARY EXHIBITS',
				description:
					'(a) During Trial or Hearing.\n' +
					'(b) After Trial or Hearing.\n' +
					'(c) After Final Determination.'
			},
			{
				slug: 'rule-54',
				id: 'RULE 54',
				name: 'COURTS AND CLERKS',
				description: '(a) Court Always Open.\n' + '(b) Clerk’s Office.'
			},
			{
				slug: 'rule-55',
				id: 'RULE 55',
				name: 'VISITING LAWYERS',
				description: '(a) In General.\n' + '(b) Appearances by Service Lawyers.'
			},
			{
				slug: 'rule-56',
				id: 'RULE 56',
				name: 'LEGAL ASSISTANCE BY LAW STUDENTS',
				description:
					'(a) Permitted Activities on Behalf of a Criminal Defendant.\n' +
					'(b) Permitted Activities on Behalf of the State.\n' +
					'(c) Written Consent and Approval.\n' +
					'(d) Other Conditions.'
			},
			{
				slug: 'rule-57',
				id: 'RULE 57',
				name: 'DEFINITIONS',
				description:
					'(a) Arrest Tracking Number (ATN).\n' +
					'(b) Attorney for the State.\n' +
					'(c) Charge Tracking Number (CTN).\n' +
					'(d) Court.\n' +
					'(e) District Court Judge.\n' +
					'(f) State Identification Number.\n' +
					'(g) Superior Court Justice.\n' +
					'(h) Statute Sequence Number.'
			},
			{
				slug: 'rules-58-to-64',
				id: 'RULES 58 TO 64',
				name: '[RESERVED]'
			}
		]
	},
	{
		id: 'X',
		name: 'PROCEEDINGS FOR POST-CONVICTION REVIEW',
		rules: [
			{
				slug: 'rule-65',
				id: 'RULE 65',
				name: 'NATURE OF THE PROCEEDING'
			},
			{
				slug: 'rule-66',
				id: 'RULE 66',
				name: 'PREREQUISITES TO AN ADJUDICATION ON THE MERITS'
			},
			{
				slug: 'rule-67',
				id: 'RULE 67',
				name: 'FORM AND CONTENTS OF THE PETITION',
				description:
					'(a) Form Prescribed by Supreme Judicial Court.\n' +
					'(b) Challenges Allowed in Single Petition.\n' +
					'(c) Designation of Respondent.\n' +
					'(d) Identification of Criminal Judgment, Post-sentencing Proceeding, Court, and Date.\n' +
					'(e) Prerequisites to an Adjudication on the Merits; Reasons for Relief and Facts in Support Thereof.\n' +
					'(f) Specification of Relief Sought.'
			},
			{
				slug: 'rule-68',
				id: 'RULE 68',
				name: 'FILING OF THE PETITION'
			},
			{
				slug: 'rule-69',
				id: 'RULE 69',
				name: 'ASSIGNED COUNSEL',
				description:
					'(a) Compliance With 15 M.R.S. ch. 305-A by Petitioner.\n' +
					'(b) Determination of Indigency; Assignment and Compensation of Counsel.\n' +
					'(c) Continuing Duty of Counsel to Represent Petitioner.'
			},
			{
				slug: 'rule-69a',
				id: 'RULE 69A',
				name: 'ASSIGNED JUSTICE OR JUDGE',
				description:
					'(a) Assignment by Chief Justice of the Superior Court or by Designee.\n' +
					'(b) Assignment of Trial Justice or Judge.\n' +
					'(c) Assignment Other Than of the Trial Justice or Trial Judge.'
			},
			{
				slug: 'rule-70',
				id: 'RULE 70',
				name: 'REVIEW OF THE PETITION BY THE COURT; SUMMARY DISMISSAL; RESPONSE; AMENDMENT TO THE PETITION; WITHDRAWAL OF PETITION; DISMISSAL OF PETITION WITH PREJUDICE FOR FAILURE TO PROSECUTE',
				description:
					'(a) Review of Petition by the Court.\n' +
					'(b) Summary Dismissal or Stay of the Petition.\n' +
					'(c) Response; Amendment to Petition.\n' +
					'(d) Withdrawal of Petition.\n' +
					'(e) Dismissal of Petition for Failure to Prosecute.'
			},
			{
				slug: 'rule-71',
				id: 'RULE 71',
				name: 'RESPONSE',
				description:
					'(a) When Required.\n' +
					'(b) Enlargement of Time to File.\n' +
					'(c) Contents of Response.\n' +
					'(d) Materials Attached to or Filed With Response.'
			},
			{
				slug: 'rule-71a',
				id: 'RULE 71A',
				name: 'FILING A RESPONSE SEEKING DISMISSAL; TIMELY DISPOSITION BY THE COURT'
			},
			{
				slug: 'rule-72',
				id: 'RULE 72',
				name: 'DISCOVERY',
				description: '(a) In General.\n' + '(b) Discovery From Former Defense Counsel.'
			},
			{
				slug: 'rule-72a',
				id: 'RULE 72A',
				name: 'CONFERENCE FOLLOWING THE FILING OF THE PLEADINGS',
				description: '(a) Scheduling.\n' + '(b) Matters to Be Considered at Conference.'
			},
			{
				slug: 'rule-73',
				id: 'RULE 73',
				name: 'EVIDENTIARY HEARING, BRIEFS, AND ARGUMENTS',
				description:
					'(a) Evidentiary Hearing.\n' +
					'(b) Time for Briefs When No Hearing.\n' +
					'(c) Time for Briefs When Hearing Held.\n' +
					'(d) Oral Argument.'
			},
			{
				slug: 'rule-73a',
				id: 'RULE 73A',
				name: 'MOTION FOR JUDGMENT'
			},
			{
				slug: 'rule-74',
				id: 'RULE 74',
				name: 'BAIL PENDING FINAL DISPOSITION OF THE PETITION',
				description:
					'(a) Application to the Court.\n' +
					'(b) Standards Governing Bail.\n' +
					'(c) Revocation of Bail Pending Final Disposition of Petition.'
			},
			{
				slug: 'rule-75',
				id: 'RULE 75',
				name: 'BAIL PENDING APPEAL WHEN RELIEF IS GRANTED TO THE PETITIONER',
				description:
					'(a) Application to the Court.\n' +
					'(b) Standards Governing Bail Pending Appeal.\n' +
					'(c) Revocation of Bail Granted Pending Appeal.'
			},
			{
				slug: 'rule-75a',
				id: 'RULE 75A',
				name: 'STAY OF EXECUTION',
				description: '(a) Bail Pending Final Disposition.\n' + '(b) Bail Pending Appeal.'
			},
			{
				slug: 'rules-76-to-84',
				id: 'RULES 76 TO 84',
				name: '[RESERVED]'
			}
		]
	},
	{
		id: 'XI',
		name: 'EXTRADITION PROCEEDINGS',
		rules: [
			{
				slug: 'rule-85',
				id: 'RULE 85',
				name: 'NATURE OF THE PROCEEDINGS'
			},
			{
				slug: 'rule-86',
				id: 'RULE 86',
				name: 'ASSIGNMENT OF COUNSEL'
			},
			{
				slug: 'rule-87',
				id: 'RULE 87',
				name: 'DISCOVERY'
			},
			{
				slug: 'rules-88-to-94',
				id: 'RULES 88 TO 94',
				name: '[RESERVED]'
			}
		]
	},
	{
		id: 'XII',
		name: 'POSTCONVICTION MOTION FOR DNA ANALYSIS; NEW TRIAL HEARING',
		rules: [
			{
				slug: 'rule-95',
				id: 'RULE 95',
				name: 'INITIATION OF PROCEEDINGS',
				description:
					'(a) Person Entitled to Bring a Motion; Filing and Service.\n' +
					'(b) Docketing and Assignment.'
			},
			{
				slug: 'rule-96',
				id: 'RULE 96',
				name: 'ASSIGNMENT OF COUNSEL',
				description:
					'(a) Compliance with 15 M.R.S. § 2138(3).\n' +
					'(b) Determination of Indigency; Assignment and Compensation; Continuing Duty to Represent.'
			},
			{
				slug: 'rule-97',
				id: 'RULE 97',
				name: 'INITIAL TRIAL COURT PROCEEDINGS',
				description:
					'(a) Order Preserving Evidence.\n' +
					'(b) Court Findings; Order Directing Crime Lab to Perform DNA Analysis.\n' +
					'(c) Payment of Cost of DNA Analysis.'
			},
			{
				slug: 'rule-98',
				id: 'RULE 98',
				name: 'DNA ANALYSIS RESULTS',
				description:
					'(a) Compliance With 15 M.R.S. § 2138(8).\n' +
					'(b) Analysis Results Other Than That the Person Is Not the Source of the Evidence.\n' +
					'(c) Analysis Results Showing the Person Is Not the Source of the Evidence.\n' +
					'(d) Request for Reanalysis by the Attorney for the State.'
			},
			{
				slug: 'rule-99',
				id: 'RULE 99',
				name: 'HEARING; COURT FINDINGS; NEW TRIAL GRANTED OR DENIED'
			},
			{
				slug: 'rules-100-to-104',
				id: 'RULES 100 TO 104',
				name: '[RESERVED]'
			}
		]
	},
	{
		id: 'XIII',
		name: 'POST-JUDGMENT MOTION AND HEARING FOR DETERMINATION OF FACTUAL INNOCENCE AND CORRECTION OF RECORD BASED ON A PERSON’S IDENTITY HAVING BEEN STOLEN AND FALSELY USED IN A CRIMINAL PROCEEDING; SUBSEQUENT DISCOVERY OF FRAUD OR MISREPRESENTATION',
		rules: [
			{
				slug: 'rule-105',
				id: 'RULE 105',
				name: 'INITIATION OF PROCEEDINGS',
				description:
					'(a) Person or Entity Entitled to File a Post-Judgment Motion.\n' +
					'(b) Docketing and Assignment of Post-Judgment Motion.\n' +
					'(c) Service of the Post-Judgment Motion.'
			},
			{
				slug: 'rule-106',
				id: 'RULE 106',
				name: 'ASSIGNMENT OF COUNSEL',
				description:
					'(a) Compliance with 15 M.R.S. § 2183(2).\n' +
					'(b) Determination of Indigency; Assignment and Compensation; Continuing Duty to Represent.'
			},
			{
				slug: 'rule-107',
				id: 'RULE 107',
				name: 'REPRESENTATION OF THE STATE'
			},
			{
				slug: 'rule-108',
				id: 'RULE 108',
				name: 'HEARING; CERTIFICATION OF RESULTS; CORRECTION OF THE RECORD'
			},
			{
				slug: 'rule-109',
				id: 'RULE 109',
				name: 'SUBSEQUENT DISCOVERY OF FRAUD OR MISREPRESENTATION'
			}
		]
	},
	{
		id: 'XIV',
		name: 'CIVIL VIOLATIONS',
		rules: [
			{
				slug: 'rule-110',
				id: 'RULE 110',
				name: 'CIVIL VIOLATIONS',
				description:
					'(a) Applicability.\n' +
					'(b) Commencement of Proceedings.\n' +
					'(c) Content of Citation and Complaint.\n' +
					'(d) Pleadings of Defendant.\n' +
					'(e) Venue.\n' +
					'(f) Discovery.\n' +
					'(g) Standard of Proof.\n' +
					'(h) Default.\n' +
					'(i) Appeal.\n' +
					'(j) Costs.\n' +
					'(k) Notice of Orders or Judgments.'
			},
			{
				slug: 'rule-111',
				id: 'RULE 111',
				name: 'SEARCH WARRANTS FOR SCHEDULE Z DRUGS',
				description: '(a) Issuance of Search Warrant.\n' + '(b) Suppression of Evidence.'
			}
		]
	}
];
