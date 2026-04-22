import React from 'react';
import { translate } from 'react-switch-lang';
import { Icon, Button, Checkbox, Segment, Grid, Image, GridColumn, Input, Label } from 'semantic-ui-react';
import CustomTable from './../../share/customTable';
// import { Carousel } from '3d-react-carousal';
class guideLineView extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            text: '',
            testChecked: false,
            focus2: false
        };
    }
    setText = (e, { name, value, checked }) => {
        console.log('e', e);
        this.setState({ [name]: value });
    };
    setChecked = (e, { name, value, checked }) => {
        if ((name = 'testChecked')) {
            this.setState({ [name]: checked });
        }
    };
    moseov = () => {
        this.setState({ focus2: true });
    };
    moseov2 = () => {
        this.setState({ focus2: false });
    };
    render() {
        const { text, testChecked, focus2 } = this.state;
        const { arrayTest, arrayTestList } = this.props;

        const columns = [
            {
                name: 'Date',
                selector: 'title',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.date ? row.date : '-'}</div>,
                sortable: true,
                width: '10vw'
            },
            {
                name: 'Title',
                selector: 'title',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.title ? row.title : '-'}</div>,
                sortable: true,
                width: '36vw'
            },
            {
                name: 'Department',
                selector: 'date',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.department ? row.department : '-'}</div>,
                sortable: true,
                width: '10vw'
            }
        ];

        return (
            <React.Fragment>
                <div className="guideLine !p-6 ">
                    <div className="!flex !justify-center !text-3xl !text-black !pb-6">Guide Line For C Flow</div>
                    <Grid columns="equal">
                        <Grid.Row stretched>
                            <Grid.Column width={10}>
                                <Segment>
                                    <div className="flex justify-center !items-center">
                                        <div className="!w-[800px] !h-[350px] ">
                                            {/* <Carousel slides={slides} autoplay={true} interval={4000} /> */}
                                        </div>
                                    </div>
                                </Segment>
                                <Segment>
                                    {/* <div className="segModuleList !overflow-x-auto">
                                        {arrayTestList.map((arr, i) => {
                                            return (
                                                <div key={i}>
                                                    <Grid.Column>
                                                        {arr.date}
                                                        {arr.title}
                                                        {arr.department}
                                                    </Grid.Column>
                                                </div>
                                            );
                                        })}
                                    </div> */}
                                    <div>
                                        <CustomTable columns={columns} datas={arrayTestList} />
                                    </div>
                                </Segment>
                            </Grid.Column>
                            <Grid.Column>
                                <Segment>
                                    <Button className="loginBtn" size="small" fluid>
                                        <p className="!text-white">log in</p>
                                    </Button>
                                    <div className="!flex !justify-between">
                                        <div>Register</div>
                                        <div>Find Password</div>
                                    </div>
                                </Segment>
                                <Segment>
                                    <div className="!p-3 ">
                                        <div className="topModuleCard !flex !justify-between">
                                            <div>
                                                <p className="!text-1xl ">module</p>
                                            </div>
                                            <div className="!pt-1">
                                                
                                                <Icon name="list layout" size="large" className="" />
                                                <Icon name="block layout" size="large" />
                                            </div>
                                        </div>
                                        <hr className="Line" />
                                        <div className="segModule !overflow-x-auto">
                                            {arrayTest.map((arr, i) => {
                                                return (
                                                    <div key={i}>
                                                        <Label className="!bg-white !text-3xl ! text-black">
                                                            <Image
                                                                avatar
                                                                spaced="right"
                                                                src="https://react.semantic-ui.com/images/avatar/small/elliot.jpg"
                                                            />
                                                            {arr.name}
                                                        </Label>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </Segment>
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                    <div className="!mt-16">
                        <p className="!text-3xl pb-4 !flex !justify-center !text-black">Color Code</p>
                        <Grid relaxed columns={4}>
                            <Grid.Column>
                                <Segment>
                                    <Button className="color1" size="small" fluid primary>
                                        <p className="!text-white">#4879ED</p>
                                    </Button>
                                </Segment>
                            </Grid.Column>
                            <Grid.Column>
                                <Segment>
                                    <Button className="color2" size="small" fluid>
                                        <p className="!text-black">#DFE5F5</p>
                                    </Button>
                                </Segment>
                            </Grid.Column>
                            <Grid.Column>
                                <Segment>
                                    <Button className="color3" size="small" fluid>
                                        <p className="!text-white">#0F182A</p>
                                    </Button>
                                </Segment>
                            </Grid.Column>
                            <Grid.Column>
                                <Segment>
                                    <Button className="color4" size="small" fluid>
                                        <p className="!text-white">#A6A5A5</p>
                                    </Button>
                                </Segment>
                            </Grid.Column>
                            <Grid.Column>
                                <Segment>
                                    <Button className="color5" size="small" fluid>
                                        <p className="!text-black">#E1E2E3</p>
                                    </Button>
                                </Segment>
                            </Grid.Column>
                            <Grid.Column>
                                <Segment>
                                    <Button className="color6" size="small" fluid>
                                        <p className="!text-black">#F7F7F7</p>
                                    </Button>
                                </Segment>
                            </Grid.Column>
                        </Grid>
                    </div>
                    <div className="!mt-16">
                        <Grid>
                            <GridColumn width={4}>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black">Buttons</p>
                                <Grid.Column width={5}>
                                    <Segment>
                                        <Button className="color1" size="small" fluid>
                                            <p className="!text-white">button</p>
                                        </Button>
                                    </Segment>
                                </Grid.Column>
                            </GridColumn>
                            <GridColumn width={5}>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black">checked</p>

                                <Grid.Column width={6}>
                                    <Segment>
                                        <div>
                                            <p>Check value:{testChecked ? 'trueKa' : 'FalseKa'}</p>
                                        </div>
                                    </Segment>
                                </Grid.Column>
                                <Grid.Column width={6}>
                                    <Segment>
                                        <div>
                                            <Checkbox checked={testChecked} onChange={this.setChecked} name={'testChecked'} />
                                        </div>
                                    </Segment>
                                </Grid.Column>
                            </GridColumn>
                            <GridColumn width={6}>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black">text Input</p>
                                <Grid.Column width={6}>
                                    <Segment>
                                        <div>
                                            <p>text value:{text}</p>
                                        </div>
                                    </Segment>
                                </Grid.Column>
                                <Grid.Column width={6}>
                                    <Segment>
                                        <Input
                                            fluid
                                            focus={focus2}
                                            onMouseOver={this.moseov}
                                            onMouseOut={this.moseov2}
                                            placeholder="input"
                                            value={text}
                                            onChange={this.setText}
                                            name="text"
                                        />
                                    </Segment>
                                </Grid.Column>
                            </GridColumn>
                        </Grid>
                    </div>
                    <div className="!mt-16">
                        <p className="!text-3xl pb-4 !flex !justify-center !text-black">Line 0.5 E2E2E2</p>
                        <hr className="Line" />
                    </div>
                    <div className="!mt-16">
                        <Grid>
                            <GridColumn width={5}>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black">Font</p>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black ">Noto Sans Thai</p>
                                <p className="!flex !justify-center  !text-[22px] !font-bold">Headline 01 bold</p>
                                <p className="!flex !justify-center  !text-[18px] !font-bold">Headline 02 bold</p>
                                <p className="!flex !justify-center  !text-[18px] !font-medium">Headline 03 medium</p>
                                <p className="!flex !justify-center  !text-[16px]!font-medium">Headline 04 medium</p>
                                <p className="!flex !justify-center  !text-[14px]!font-medium">Headline 05 medium</p>
                                <p className="!flex !justify-center  !text-[16px] !font-normal">Headline 06 regular</p>
                            </GridColumn>
                            <GridColumn width={5}>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black">Font</p>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black ">Noto Sans Thai</p>
                                <p className="!flex !justify-center  !text-[16px] !font-normal">Paragraph 01 regular</p>
                                <p className="!flex !justify-center  !text-[14px] !font-normal">Paragraph 02 regular</p>
                                <p className="!flex !justify-center  !text-[12px] !font-normal">Paragraph (sub)</p>
                            </GridColumn>
                            <GridColumn width={6}>
                                <p className="!text-3xl pb-4 !flex !justify-center !text-black">Font Color</p>
                                <Grid.Column width={6}>
                                    <Segment>
                                        <Button className="colorFont1" size="small" fluid>
                                            <p className="!text-white">#0F182A</p>
                                        </Button>
                                    </Segment>
                                </Grid.Column>
                                <Grid.Column width={6}>
                                    <Segment>
                                        <Button className="colorFont2" size="small" fluid>
                                            <p className="!text-white">#A6A5A5</p>
                                        </Button>
                                    </Segment>
                                </Grid.Column>
                            </GridColumn>
                        </Grid>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default translate(guideLineView);
