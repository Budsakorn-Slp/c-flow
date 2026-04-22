import React from 'react';
import DataTable from 'react-data-table-component';
import { translate } from 'react-switch-lang';
import { Grid, Input } from 'semantic-ui-react';

class CustomTable extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            filterText: ''
        };
    }
    onChangeFilter = (e, { value }) => {
        // if (value !== '') {
        //     this.setState({ filterText: value.toLowerCase() });
        // }
        this.setState({ filterText: value })
    };
    clearFilter = () => {
        this.setState({ filterText: '' });
    };
    render() {
        const {
            columns,
            datas,
            title,
            t,
            pagination = true,
            paginationPerPage,
            className,
            canFilter,
            filterKey,
            filterKey2,
            filterKey3,
            filterKey4,
            conditionalRowStyles
        } = this.props;
        let filterData = datas;
        const { filterText } = this.state;

        if (canFilter && (filterKey || filterKey2 || filterKey3 || filterKey4) && filterText !== '') {
            filterData = datas.filter(
                (d) => (d[filterKey] && d[filterKey].toLowerCase().search(filterText) >= 0)
                    || (d[filterKey2] && d[filterKey2].toLowerCase().search(filterText) >= 0)
                    || (d[filterKey3] && d[filterKey3].toLowerCase().search(filterText) >= 0)
                    || (d[filterKey4] && d[filterKey4].toLowerCase().search(filterText) >= 0)
            );
        } else if (filterText === "") {
            filterData = this.props.datas
        }
        if (!Array.isArray(columns) || !Array.isArray(filterData)) {
            return (
                <div style={{ textAlign: 'center' }}>
                    <p>{t('share.noData')}</p>
                </div>
            );
        }

        let mapColums = columns,
            mapDatas = filterData.map((d, i) => {
                return { ...d, no: i + 1 };
            });

        const customStyles = {
            headRow: {
                style: {
                    backgroundColor: '#ccc',
                    textAlign: 'center'
                }
            },
            headCells: {
                style: {
                    color: '#202124',
                    fontSize: '14px',
                    fontWeight: 'bold'
                }
            },
            rows: {
                highlightOnHoverStyle: {
                    backgroundColor: 'rgb(230, 244, 244)',
                    borderBottomColor: '#FFFFFF',
                    borderRadius: '25px',
                    outline: '1px solid #FFFFFF'
                }
            },
            pagination: {
                style: {
                    border: 'none'
                }
            }
        };
        const paginationOptions = { rowsPerPageText: t('share.rowsPerPage'), rangeSeparatorText: t('share.rangeSeparator') };
        let paginationRowsPerPageOptions = [10, 15, 20, 25, 30, 50, 100];

        if (paginationPerPage) {
            paginationRowsPerPageOptions = [];
            for (let index = 1; index < 6; index++) {
                paginationRowsPerPageOptions.push(index * paginationPerPage);
            }
        }
        return (
            <div className={`module customTable ${className ? className : ''}`}>
                {title && <p>{title}</p>}
                {canFilter && (
                    <React.Fragment>
                        <Grid>
                            {/* <Grid.Row textAlign={"right"} verticalAlign="middle" className="margin10">
								<Grid.Column width={10}></Grid.Column>
								<Grid.Column width={5}>
									<Input onChange={this.onChangeFilter} style={{ width: '100%' }} placeholder={`${filterKey}${filterKey2 ? ` / ${filterKey2}` : ""}`} />
								</Grid.Column>
								<Grid.Column width={1}>
									<Button icon onClick={this.clearFilter}>   <Icon name='delete' /></Button>
								</Grid.Column>
							</Grid.Row> */}
                            <Grid.Row verticalAlign="middle" style={{ marginBottom: '3vh' }}>
                                <Grid.Column width={13}></Grid.Column>
                                <Grid.Column width={3}>
                                    <Input
                                        onChange={this.onChangeFilter}
                                        style={{ width: '100%' }}
                                        placeholder={`${t('common.search')}`}
                                        icon="search"
                                        autoComplete="off"
                                    // placeholder={`${filterKey}${filterKey2 ? ` / ${filterKey2}` : ''}`}
                                    />
                                </Grid.Column>
                                {/* <Grid.Column width={1}>
                                    <Button icon onClick={this.clearFilter}>   <Icon name='delete' /></Button>
                                </Grid.Column> */}
                            </Grid.Row>
                        </Grid>
                    </React.Fragment>
                )}
                <DataTable
                    conditionalRowStyles={conditionalRowStyles}
                    columns={mapColums}
                    data={mapDatas}
                    pagination={pagination}
                    paginationPerPage={paginationPerPage ? paginationPerPage : 10}
                    paginationRowsPerPageOptions={paginationRowsPerPageOptions}
                    paginationComponentOptions={paginationPerPage ? null : paginationOptions}
                    customStyles={customStyles}
                    noHeader={true}
                    noDataComponent={
                        <div className="boxNoData">
                            <p>{t('share.noData')}</p>
                        </div>
                    }
                    persistTableHead={false}
                    responsive={true}
                    fixedHeader
                    overflowY={true}
                    selectableRows={this.props.selectableRows ? this.props.selectableRows : false}
                    onRowClicked={this.props.onRowClicked ? this.props.onRowClicked : null}
                />
            </div>
        );
    }
}

export default translate(CustomTable);
