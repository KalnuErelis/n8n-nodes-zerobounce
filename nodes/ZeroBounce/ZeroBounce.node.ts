import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IDataObject,
	NodeOperationError,
} from 'n8n-workflow';

export class ZeroBounce implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ZeroBounce',
		name: 'zeroBounce',
		icon: 'file:zerobounce.png',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
		description: 'Interact with ZeroBounce email validation and enrichment API',
		defaults: {
			name: 'ZeroBounce',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'zeroBounceApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Account',
						value: 'account',
					},
					{
						name: 'Validation',
						value: 'validation',
					},
					{
						name: 'AI Scoring',
						value: 'scoring',
					},
					{
						name: 'Email Finder',
						value: 'emailFinder',
					},
					{
						name: 'Domain Search',
						value: 'domainSearch',
					},
					{
						name: 'Activity Data',
						value: 'activityData',
					},
				],
				default: 'validation',
			},

			// ============= ACCOUNT OPERATIONS =============
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['account'],
					},
				},
				options: [
					{
						name: 'Get Credits Balance',
						value: 'getCredits',
						description: 'Get remaining API credits',
						action: 'Get credits balance',
					},
					{
						name: 'Get API Usage',
						value: 'getApiUsage',
						description: 'Get API usage statistics',
						action: 'Get API usage',
					},
				],
				default: 'getCredits',
			},

			// ============= VALIDATION OPERATIONS =============
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['validation'],
					},
				},
				options: [
					{
						name: 'Validate Email',
						value: 'validate',
						description: 'Validate a single email address',
						action: 'Validate an email address',
					},
					{
						name: 'Validate Batch',
						value: 'batchValidate',
						description: 'Submit a batch of emails for validation',
						action: 'Submit batch validation',
					},
					{
						name: 'Send File',
						value: 'sendFile',
						description: 'Upload a CSV file for bulk validation',
						action: 'Send file for bulk validation',
					},
					{
						name: 'Check File Status',
						value: 'checkFileStatus',
						description: 'Check the status of a bulk validation file',
						action: 'Check file status',
					},
					{
						name: 'Get File Results',
						value: 'getFile',
						description: 'Get the results of a bulk validation',
						action: 'Get file results',
					},
					{
						name: 'Delete File',
						value: 'deleteFile',
						description: 'Delete a bulk validation file',
						action: 'Delete file',
					},
				],
				default: 'validate',
			},

			// ============= AI SCORING OPERATIONS =============
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['scoring'],
					},
				},
				options: [
					{
						name: 'Score Email',
						value: 'scoreEmail',
						description: 'Get AI scoring for a single email',
						action: 'Score an email address',
					},
					{
						name: 'Send File',
						value: 'sendFile',
						description: 'Upload a CSV file for bulk AI scoring',
						action: 'Send file for bulk scoring',
					},
					{
						name: 'Check File Status',
						value: 'checkFileStatus',
						description: 'Check the status of a bulk scoring file',
						action: 'Check scoring file status',
					},
					{
						name: 'Get File Results',
						value: 'getFile',
						description: 'Get the results of bulk AI scoring',
						action: 'Get scoring file results',
					},
					{
						name: 'Delete File',
						value: 'deleteFile',
						description: 'Delete a bulk scoring file',
						action: 'Delete scoring file',
					},
				],
				default: 'scoreEmail',
			},

			// ============= EMAIL FINDER OPERATIONS =============
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['emailFinder'],
					},
				},
				options: [
					{
						name: 'Find Email',
						value: 'findEmail',
						description: 'Find email address from name and domain',
						action: 'Find an email address',
					},
					{
						name: 'Send File',
						value: 'sendFile',
						description: 'Upload a CSV file for bulk email finding',
						action: 'Send file for bulk email finding',
					},
					{
						name: 'Check File Status',
						value: 'checkFileStatus',
						description: 'Check the status of a bulk email finder file',
						action: 'Check email finder file status',
					},
					{
						name: 'Get File Results',
						value: 'getFile',
						description: 'Get the results of bulk email finding',
						action: 'Get email finder file results',
					},
					{
						name: 'Delete File',
						value: 'deleteFile',
						description: 'Delete a bulk email finder file',
						action: 'Delete email finder file',
					},
				],
				default: 'findEmail',
			},

			// ============= DOMAIN SEARCH OPERATIONS =============
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['domainSearch'],
					},
				},
				options: [
					{
						name: 'Search Domain',
						value: 'searchDomain',
						description: 'Search for emails associated with a domain',
						action: 'Search a domain',
					},
					{
						name: 'Send File',
						value: 'sendFile',
						description: 'Upload a CSV file for bulk domain search',
						action: 'Send file for bulk domain search',
					},
					{
						name: 'Check File Status',
						value: 'checkFileStatus',
						description: 'Check the status of a bulk domain search file',
						action: 'Check domain search file status',
					},
					{
						name: 'Get File Results',
						value: 'getFile',
						description: 'Get the results of bulk domain search',
						action: 'Get domain search file results',
					},
					{
						name: 'Delete File',
						value: 'deleteFile',
						description: 'Delete a bulk domain search file',
						action: 'Delete domain search file',
					},
				],
				default: 'searchDomain',
			},

			// ============= ACTIVITY DATA OPERATIONS =============
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['activityData'],
					},
				},
				options: [
					{
						name: 'Get Activity Data',
						value: 'getActivityData',
						description: 'Get activity data for an email address',
						action: 'Get activity data',
					},
				],
				default: 'getActivityData',
			},

			// ============= VALIDATION FIELDS =============
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						resource: ['validation', 'activityData'],
						operation: ['validate', 'getActivityData'],
					},
				},
				description: 'The email address to validate or get activity data for',
			},
			{
				displayName: 'IP Address',
				name: 'ipAddress',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['validation'],
						operation: ['validate'],
					},
				},
				description: 'The IP address the email signed up from (optional)',
			},

			// ============= ACCOUNT FIELDS =============
			{
				displayName: 'Start Date',
				name: 'startDate',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						resource: ['account'],
						operation: ['getApiUsage'],
					},
				},
				description: 'Start date for API usage (YYYY-MM-DD format)',
			},
			{
				displayName: 'End Date',
				name: 'endDate',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						resource: ['account'],
						operation: ['getApiUsage'],
					},
				},
				description: 'End date for API usage (YYYY-MM-DD format)',
			},

			// ============= BATCH VALIDATION FIELDS =============
			{
				displayName: 'Emails',
				name: 'emails',
				type: 'json',
				default: '[]',
				required: true,
				displayOptions: {
					show: {
						resource: ['validation'],
						operation: ['batchValidate'],
					},
				},
				description: 'Array of email addresses. Format: [{"email": "test@example.com"}, {"email": "test2@example.com"}]',
			},

			// ============= AI SCORING FIELDS =============
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						resource: ['scoring'],
						operation: ['scoreEmail'],
					},
				},
				description: 'The email address to score',
			},
			{
				displayName: 'IP Address',
				name: 'ipAddress',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['scoring'],
						operation: ['scoreEmail'],
					},
				},
				description: 'The IP address (optional)',
			},

			// ============= EMAIL FINDER FIELDS =============
			{
				displayName: 'Domain',
				name: 'domain',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						resource: ['emailFinder'],
						operation: ['findEmail'],
					},
				},
				description: 'The company domain (e.g., google.com)',
			},
			{
				displayName: 'First Name',
				name: 'firstName',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['emailFinder'],
						operation: ['findEmail'],
					},
				},
				description: 'First name of the person',
			},
			{
				displayName: 'Middle Name',
				name: 'middleName',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['emailFinder'],
						operation: ['findEmail'],
					},
				},
				description: 'Middle name of the person (optional)',
			},
			{
				displayName: 'Last Name',
				name: 'lastName',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['emailFinder'],
						operation: ['findEmail'],
					},
				},
				description: 'Last name of the person',
			},

			// ============= DOMAIN SEARCH FIELDS =============
			{
				displayName: 'Domain',
				name: 'domain',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						resource: ['domainSearch'],
						operation: ['searchDomain'],
					},
				},
				description: 'The domain to search (e.g., google.com)',
			},

			// ============= FILE OPERATIONS FIELDS (shared) =============
			{
				displayName: 'File ID',
				name: 'fileId',
				type: 'string',
				default: '',
				required: true,
				displayOptions: {
					show: {
						operation: ['checkFileStatus', 'getFile', 'deleteFile'],
					},
				},
				description: 'The file ID returned from the send file operation',
			},
			{
				displayName: 'CSV Data',
				name: 'csvData',
				type: 'string',
				default: '',
				typeOptions: {
					rows: 10,
				},
				required: true,
				displayOptions: {
					show: {
						operation: ['sendFile'],
					},
				},
				description: 'CSV file content to upload. First row should be headers.',
			},
			{
				displayName: 'Has Header Row',
				name: 'hasHeaderRow',
				type: 'boolean',
				default: true,
				displayOptions: {
					show: {
						operation: ['sendFile'],
					},
				},
				description: 'Whether the CSV file has a header row',
			},
			{
				displayName: 'Email Column',
				name: 'emailColumn',
				type: 'number',
				default: 1,
				displayOptions: {
					show: {
						operation: ['sendFile'],
						resource: ['validation', 'scoring'],
					},
				},
				description: 'Column number containing email addresses (1-based index)',
			},
			{
				displayName: 'Return URL',
				name: 'returnUrl',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						operation: ['sendFile'],
					},
				},
				description: 'Webhook URL to receive notification when file processing is complete',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const credentials = await this.getCredentials('zeroBounceApi');

		const baseUrl = 'https://api.zerobounce.net/v2';

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;
				let responseData: IDataObject = {};

				// ============= ACCOUNT OPERATIONS =============
				if (resource === 'account') {
					if (operation === 'getCredits') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/getcredits`,
							qs: {
								api_key: credentials.apiKey,
							},
							json: true,
						});
					} else if (operation === 'getApiUsage') {
						const startDate = this.getNodeParameter('startDate', i, '') as string;
						const endDate = this.getNodeParameter('endDate', i, '') as string;

						const qs: IDataObject = {
							api_key: credentials.apiKey,
						};

						if (startDate) {
							qs.start_date = startDate.split('T')[0];
						}
						if (endDate) {
							qs.end_date = endDate.split('T')[0];
						}

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/getapiusage`,
							qs,
							json: true,
						});
					}
				}

				// ============= VALIDATION OPERATIONS =============
				else if (resource === 'validation') {
					if (operation === 'validate') {
						const email = this.getNodeParameter('email', i) as string;
						const ipAddress = this.getNodeParameter('ipAddress', i, '') as string;

						const qs: IDataObject = {
							api_key: credentials.apiKey,
							email,
						};

						if (ipAddress) {
							qs.ip_address = ipAddress;
						}

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/validate`,
							qs,
							json: true,
						});
					} else if (operation === 'batchValidate') {
						const emailsJson = this.getNodeParameter('emails', i) as string;
						let emails: IDataObject[];

						try {
							emails = JSON.parse(emailsJson);
						} catch (error) {
							throw new NodeOperationError(
								this.getNode(),
								`Invalid JSON format for emails: ${error.message}`,
								{ itemIndex: i },
							);
						}

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/validatebatch`,
							qs: {
								api_key: credentials.apiKey,
							},
							body: {
								email_batch: emails,
							},
							json: true,
						});
					} else if (operation === 'sendFile') {
						const csvData = this.getNodeParameter('csvData', i) as string;
						const hasHeaderRow = this.getNodeParameter('hasHeaderRow', i) as boolean;
						const emailColumn = this.getNodeParameter('emailColumn', i) as number;
						const returnUrl = this.getNodeParameter('returnUrl', i, '') as string;

						const formData: IDataObject = {
							api_key: credentials.apiKey,
							email_address_column: emailColumn,
							has_header_row: hasHeaderRow,
							file: {
								value: Buffer.from(csvData),
								options: {
									filename: 'validation.csv',
									contentType: 'text/csv',
								},
							},
						};

						if (returnUrl) {
							formData.return_url = returnUrl;
						}

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/sendfile`,
							formData,
							json: true,
						});
					} else if (operation === 'checkFileStatus') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/filestatus`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'getFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/getfile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'deleteFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/deletefile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					}
				}

				// ============= AI SCORING OPERATIONS =============
				else if (resource === 'scoring') {
					if (operation === 'scoreEmail') {
						const email = this.getNodeParameter('email', i) as string;
						const ipAddress = this.getNodeParameter('ipAddress', i, '') as string;

						const qs: IDataObject = {
							api_key: credentials.apiKey,
							email,
						};

						if (ipAddress) {
							qs.ip_address = ipAddress;
						}

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/scoring`,
							qs,
							json: true,
						});
					} else if (operation === 'sendFile') {
						const csvData = this.getNodeParameter('csvData', i) as string;
						const hasHeaderRow = this.getNodeParameter('hasHeaderRow', i) as boolean;
						const emailColumn = this.getNodeParameter('emailColumn', i) as number;
						const returnUrl = this.getNodeParameter('returnUrl', i, '') as string;

						const formData: IDataObject = {
							api_key: credentials.apiKey,
							email_address_column: emailColumn,
							has_header_row: hasHeaderRow,
							file: {
								value: Buffer.from(csvData),
								options: {
									filename: 'scoring.csv',
									contentType: 'text/csv',
								},
							},
						};

						if (returnUrl) {
							formData.return_url = returnUrl;
						}

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/scoring/sendfile`,
							formData,
							json: true,
						});
					} else if (operation === 'checkFileStatus') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/scoring/filestatus`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'getFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/scoring/getfile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'deleteFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/scoring/deletefile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					}
				}

				// ============= EMAIL FINDER OPERATIONS =============
				else if (resource === 'emailFinder') {
					if (operation === 'findEmail') {
						const domain = this.getNodeParameter('domain', i) as string;
						const firstName = this.getNodeParameter('firstName', i, '') as string;
						const middleName = this.getNodeParameter('middleName', i, '') as string;
						const lastName = this.getNodeParameter('lastName', i, '') as string;

						const qs: IDataObject = {
							api_key: credentials.apiKey,
							domain,
						};

						if (firstName) qs.first_name = firstName;
						if (middleName) qs.middle_name = middleName;
						if (lastName) qs.last_name = lastName;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/guessformat`,
							qs,
							json: true,
						});
					} else if (operation === 'sendFile') {
						const csvData = this.getNodeParameter('csvData', i) as string;
						const hasHeaderRow = this.getNodeParameter('hasHeaderRow', i) as boolean;
						const returnUrl = this.getNodeParameter('returnUrl', i, '') as string;

						const formData: IDataObject = {
							api_key: credentials.apiKey,
							has_header_row: hasHeaderRow,
							file: {
								value: Buffer.from(csvData),
								options: {
									filename: 'emailfinder.csv',
									contentType: 'text/csv',
								},
							},
						};

						if (returnUrl) {
							formData.return_url = returnUrl;
						}

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/guessformat/sendfile`,
							formData,
							json: true,
						});
					} else if (operation === 'checkFileStatus') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/guessformat/filestatus`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'getFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/guessformat/getfile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'deleteFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/guessformat/deletefile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					}
				}

				// ============= DOMAIN SEARCH OPERATIONS =============
				else if (resource === 'domainSearch') {
					if (operation === 'searchDomain') {
						const domain = this.getNodeParameter('domain', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/finddomainemail`,
							qs: {
								api_key: credentials.apiKey,
								domain,
							},
							json: true,
						});
					} else if (operation === 'sendFile') {
						const csvData = this.getNodeParameter('csvData', i) as string;
						const hasHeaderRow = this.getNodeParameter('hasHeaderRow', i) as boolean;
						const returnUrl = this.getNodeParameter('returnUrl', i, '') as string;

						const formData: IDataObject = {
							api_key: credentials.apiKey,
							has_header_row: hasHeaderRow,
							file: {
								value: Buffer.from(csvData),
								options: {
									filename: 'domainsearch.csv',
									contentType: 'text/csv',
								},
							},
						};

						if (returnUrl) {
							formData.return_url = returnUrl;
						}

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/finddomainemail/sendfile`,
							formData,
							json: true,
						});
					} else if (operation === 'checkFileStatus') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/finddomainemail/filestatus`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'getFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/finddomainemail/getfile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					} else if (operation === 'deleteFile') {
						const fileId = this.getNodeParameter('fileId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/finddomainemail/deletefile`,
							qs: {
								api_key: credentials.apiKey,
								file_id: fileId,
							},
							json: true,
						});
					}
				}

				// ============= ACTIVITY DATA OPERATIONS =============
				else if (resource === 'activityData') {
					if (operation === 'getActivityData') {
						const email = this.getNodeParameter('email', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/activity`,
							qs: {
								api_key: credentials.apiKey,
								email,
							},
							json: true,
						});
					}
				}

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(responseData),
					{ itemData: { item: i } },
				);

				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: error.message,
						},
						pairedItem: {
							item: i,
						},
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}
