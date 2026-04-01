create table landmarks (
    id number primary key,
    name varchar2(200) not null,
    category varchar2(100) not null,
    geometry mdsys.sdo_geometry not null
);

insert into user_sdo_geom_metadata (table_name, column_name, diminfo, srid)
values (
    'LANDMARKS',
    'GEOMETRY',
    mdsys.sdo_dim_array(
        mdsys.sdo_dim_element('LONG', -180, 180, 0.005),
        mdsys.sdo_dim_element('LAT', -90, 90, 0.005)
    ),
    4326
);

create index landmarks_spatial_idx
on landmarks (geometry)
indextype is mdsys.spatial_index_v2;

